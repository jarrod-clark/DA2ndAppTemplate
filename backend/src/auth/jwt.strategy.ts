import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { passportJwtSecret } from 'jwks-rsa';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'azure-jwt') {
  constructor() {
    const provider = passportJwtSecret({
      cache: true,
      rateLimit: true,
      jwksRequestsPerMinute: 5,
      jwksUri: `https://login.microsoftonline.com/${process.env.AZURE_AD_TENANT_ID}/discovery/v2.0/keys`,
    });

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKeyProvider: (request, rawJwtToken, done) => {
        console.log('Strategy: Processing token (length:', rawJwtToken ? rawJwtToken.length : 'missing', ')');
        provider(request, rawJwtToken, (err, key) => {
          if (err) {
            console.log('Strategy: Provider error:', err.message);
            return done(err);
          }
          console.log('Strategy: Key fetched successfully');
          done(null, key);
        });
      },
      audience: process.env.AZURE_AD_AUDIENCE,
      issuer: process.env.AZURE_AD_ISSUER,
      algorithms: ['RS256'],
    });
  }

  async validate(payload: any) {
    console.log('Strategy: validate called - payload claims:', {
      iss: payload.iss,
      aud: payload.aud,
      sub: payload.sub,
      exp: new Date(payload.exp * 1000).toISOString(),
      scp: payload.scp,  // Should include Full_Access
    });
    console.log('Strategy: Expected config:', {
      audience: process.env.AZURE_AD_AUDIENCE,
      issuer: process.env.AZURE_AD_ISSUER,
    });

    const email = payload.email || payload.upn || payload.preferred_username;
    const user = { userId: payload.sub, email, name: payload.name || payload.given_name };
    console.log('Strategy: Returning user:', user);
    return user;
  }
}