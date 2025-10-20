import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, Logger } from '@nestjs/common';
import { passportJwtSecret } from 'jwks-rsa';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'azure-jwt') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        jwksUri: `https://login.microsoftonline.com/${process.env.AZURE_AD_TENANT_ID}/discovery/v2.0/keys`,
      }),
      audience: process.env.AZURE_AD_AUDIENCE,
      issuer: process.env.AZURE_AD_ISSUER,
      algorithms: ['RS256'],
    });
  }

  async validate(payload: any) {
    const logger = new Logger('Bootstrap');
    logger.log('Strategy: Validating payload:', {
      iss: payload.iss,
      aud: payload.aud,
      sub: payload.sub,
      exp: new Date(payload.exp * 1000).toISOString(),  // Readable date
    });
    logger.log('Strategy: Expected:', {
      audience: process.env.AZURE_AD_AUDIENCE,
      issuer: process.env.AZURE_AD_ISSUER,
    });

    const email = payload.email || payload.upn || payload.preferred_username;
    const user = { userId: payload.sub, email, name: payload.name || payload.given_name };
    logger.log('Strategy: User extracted:', user);

    return user;
  }
}