import React, { useState } from 'react';
import { useMsal, useIsAuthenticated, useAccount } from '@azure/msal-react'
import { loginRequest } from '../authConfig';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { InteractionRequiredAuthError } from '@azure/msal-browser';


let currentYear = new Date().getFullYear();
console.log(process.env.REACT_APP_API_URL)
const CaseForm = () => {
    const { instance, accounts } = useMsal();
    const isAuthenticated = useIsAuthenticated();
    const account = useAccount(accounts[0] || null);
    console.log(account)
    const [formData, setFormData] = useState({
        enteredBy: '',
        courtCaseNumber: `T-4-FR-${currentYear}-`,
        defendantName: '',
        primaryCharge: '',
        felonyWarrant: false,
        familyViolence: false,
        defendantDob: '',
        leaNumber: '',
        agent: '',
        agency: '',
        incidentDate: '',
        arrestDate: '',
        incidentLocation: '',
        codefendant: [''],
    });
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isAuthenticated || !account) {
            alert('Please log in to submit')
            instance.loginRedirect(loginRequest)
            return;
        }

        setSubmitting(true);
                
        
        try {
            const { accessToken } = await instance.acquireTokenSilent({
                ...loginRequest,
                account: accounts[0],
            });

            console.log(formData);
            const payload = {
            ...formData,
            defendantDob: formData.defendantDob ? new Date(formData.defendantDob).toISOString() : undefined,
            incidentDate: formData.incidentDate ? new Date(formData.incidentDate).toISOString() : undefined,
            arrestDate: formData.arrestDate ? new Date(formData.arrestDate).toISOString() : undefined,
            }

            const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';
            console.log(API_URL);

            const response = await axios.post(`${API_URL}/cases`, payload, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                },
            });

            console.log('Success: ', response.data);
        } catch (error) {
            console.error('Error creating case:', error);
            if (error instanceof InteractionRequiredAuthError) {
                instance.acquireTokenRedirect(loginRequest);
            } else {
                alert('Submission failed. Check logs.')
            }
        } finally {
            setSubmitting(false);
            console.log("submitted")
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    if (!isAuthenticated) {
        return <div>Please log in to access the form.</div>
    }

    return (
        <Form onSubmit={handleSubmit}>
            <Container>
                <header>
                    <Row>
                        <h1>New Case</h1>
                    </Row>
                </header>
            </Container>
            <Container>
                <Row>
                    <Form.Group controlId="enteredBy">
                        <Form.Label>Entered By</Form.Label>
                        <Form.Control
                            type="text"
                            name="enteredBy"
                            value={formData.enteredBy}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>
                </Row>
                <Row>
                    <Col sm={3}>
                        <Form.Group controlId="courtCaseNumber">
                            <Form.Label>Court Case Number</Form.Label>
                            <Form.Control
                                type="text"
                                name="courtCaseNumber"
                                value={formData.courtCaseNumber}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={6}>
                        <Form.Group controlId="defendantName">
                            <Form.Label>Defendant Name</Form.Label>
                            <Form.Control
                                type="text"
                                name="defendantName"
                                value={formData.defendantName}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={3}>
                        <Form.Group controlId="defendantDob">
                            <Form.Label>Defendant DOB</Form.Label>
                            <Form.Control
                                type="date"
                                name="defendantDob"
                                value={formData.defendantDob}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                </Row>
                <Row>
                    <Form.Group controlId="primaryCharge">
                        <Form.Label>Primary Charge</Form.Label>
                        <Form.Control
                            type="text"
                            name="primaryCharge"
                            value={formData.primaryCharge}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>
                </Row>
                <Row>
                    <Col sm={2}>
                        <Form.Group controlId="arrestDate">
                            <Form.Label>Arrest Date</Form.Label>
                            <Form.Control
                                type="date"
                                name="arrestDate"
                                value={formData.arrestDate}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={2}>
                        <Form.Group controlId="incidentDate">
                            <Form.Label>Incident Date</Form.Label>
                            <Form.Control
                                type="date"
                                name="incidentDate"
                                value={formData.incidentDate}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={8}>
                        <Form.Group controlId="incidentLocation">
                            <Form.Label>Incident Location</Form.Label>
                            <Form.Control
                                type="text"
                                name="incidentLocation"
                                value={formData.incidentLocation}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                </Row>
                <Row>
                    <Col sm={3}>
                        <Form.Group controlId="agency">
                            <Form.Label>Agency</Form.Label>
                            <Form.Select
                                type="select"
                                name="agency"
                                value={formData.agency}
                                onChange={handleChange}
                            >
                                <option disabled value="">Select a value</option>
                                <option value="Albuquerque Police Department">Albuquerque Police Department</option>
                                <option value="Bernalillo County Sheriff's Office">Bernalillo County Sheriff's Office</option>
                                <option value="New Mexico State Police">New Mexico State Police</option>
                                <option value="UNM Police Department">UNM Police Department</option>
                                <option value="Isleta Police Department">Isleta Police Department</option>
                                <option value="Laguna Police Department">Laguna Police Department</option>
                                <option value="Pueblo of Sandia Police Department">Pueblo of Sandia Police Department</option>
                                <option value="Albuquerque Fire Department">AFR</option>
                                <option value="Albuquerque Public Schools Police Department">Albuquerque Public Schools Police Department</option>
                                <option value="Rio Rancho Police Department">Rio Rancho Police Department</option>
                                <option value="Office of the Attorney General">Office of the Attorney General</option>
                                <option value="2nd District Crime Strategies Unit">2nd District Crime Strategies Unit</option>
                                <option value="Other">Other</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col sm={2}>
                        <Form.Group controlId="leaNumber">
                            <Form.Label>LEA Number</Form.Label>
                            <Form.Control
                                type="text"
                                name="leaNumber"
                                value={formData.leaNumber}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={7}>
                        <Form.Group controlId="agent">
                            <Form.Label>Agent</Form.Label>
                            <Form.Control
                                type="text"
                                name="agent"
                                value={formData.agent}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                </Row>
                <Row>
                    <Col sm={2}>
                        <Form.Group controlId="felonyWarrant">
                            <Form.Check
                                type="checkbox"
                                label="Felony Warrant"
                                name="felonyWarrant"
                                checked={formData.felonyWarrant}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={2}>
                        <Form.Group controlId="familyViolence">
                            <Form.Check
                                type="checkbox"
                                label="Family Violence"
                                name="familyViolence"
                                checked={formData.familyViolence}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Button
                    variant="primary"
                    type="submit"
                    onClick={handleSubmit}>
                    Create Case
                </Button>
            </Container>
        </Form >

    );
};

export default CaseForm;
