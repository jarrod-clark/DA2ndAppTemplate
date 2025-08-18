// import React, { Component } from 'react';
// // import Charges from "./charges";
// import axios from 'axios';
// import "react-bootstrap"

// let currentYear = new Date().getFullYear();

// const newCaseInitialState = {
//     guid: '',
//     court_case_number: `T-4-FR-${currentYear}-`,
//     defendant_dob: '',
//     primaryCharge: '',
//     felony_warrant: '',
//     defendant_name_raw: '',
//     defendant_first: '',
//     defendant_last: '',
//     defendant_name: '',
//     incident_date: '',
//     incident_location: '',
//     agency: '',
//     lea_number: '',
//     agent: '',
//     family_violence: '',
//     arrest_list: [],
// };

// class NewCase extends Component {
//     constructor(props) {
//         super(props);
//         this.state = { ...newCaseInitialState };
//         this.handleChange = this.handleChange.bind(this);
//         this.handleSubmit = this.handleSubmit.bind(this);
//     }

//     handleChange(e) {
//         e.target.type === "checkbox"
//             ? this.setState({ [e.target.name]: e.target.checked ? 'Yes' : '' })
//             : this.setState({ [e.target.name]: e.target.value });
//     }

//     handleSubmit = async(e) => {
//         e.preventDefault();
//         try {
//             await axios.post('http://localhost:3000/cases', this.state);
//             alert('Case created successfully!');
//         } catch (error) {
//             console.error('Error creating case', error)
//         }
//         this.setState({ ...newCaseInitialState });
//     }

//     render() {
//         return (
//             <>
//                 <form id="new_case" class="forms">
//                     <header>
//                         <div class="row">
//                             <h1>New Case</h1>
//                         </div>
//                     </header>

//                     <div class="pt-4"></div>
//                     <div class="row">
//                         <div id="loading_arrests_list" class="hidden">
//                             <h4 class="d-inline-block">
//                                 <small class="text-muted">Loading arrests list</small>
//                             </h4>
//                             <div class="spinner-border spinner-border-sm" role="status">
//                                 <span class="visually-hidden"></span>
//                             </div>
//                         </div>
//                     </div>

//                     <div class="row pt-4">
//                         <div class="col">
//                             <label for="court_case_number">Court case number</label>
//                             <input
//                                 type="text"
//                                 name="court_case_number"
//                                 class="form-control case_number arrests_list"
//                                 value={ this.state.court_case_number }
//                                 onChange={ this.handleChange }
//                             />
//                         </div>
//                         <div class="col-6">
//                             <label for="defendant_name_raw">Defendant name (Last, First)</label>
//                             <input
//                                 type="text"
//                                 name="defendant_name_raw"
//                                 value={ this.state.defendant_name_raw }
//                                 onChange={ this.handleChange }
//                                 class="form-control"
//                             />
//                         </div>
//                         <div class="col">
//                             <label for="defendant_dob">Defendant DOB</label>
//                             <input
//                                 type="date"
//                                 name="defendant_dob"
//                                 value={ this.state.defendant_dob }
//                                 onChange={ this.handleChange }
//                                 class="form-control"
//                             />
//                         </div>
//                     </div>
//                     <div class="row pt-4">
//                         <div class="col">
//                             <label for="primaryCharge">Primary charge</label>
//                             <input
//                                 type="text"
//                                 name="charge"
//                                 value={ this.state.primaryCharge }
//                                 onChange={ this.handleChange }
//                             />
//                         </div>
//                     </div>
//                     <div class="row pt-4">
//                         <div class="col-2">
//                             <label for="arrest_date">Date of arrest</label>
//                             <input
//                                 type="date"
//                                 name="arrest_date"
//                                 value={ this.state.arrest_date }
//                                 onChange={ this.handleChange }
//                                 class="form-control"
//                             />
//                         </div>
//                         <div class="col-2">
//                             <label for="incident_date">Date of incident</label>
//                             <input
//                                 type="date"
//                                 name="incident_date"
//                                 value={ this.state.incident_date }
//                                 onChange={ this.handleChange }
//                                 class="form-control"
//                             />
//                         </div>
//                         <div class="col">
//                             <label for="incident_location">Location of incident</label>
//                             <input
//                                 type="text"
//                                 name="incident_location"
//                                 value={ this.state.incident_location }
//                                 onChange={ this.handleChange }
//                                 class="form-control"
//                             />
//                         </div>
//                     </div>

//                     <div class="row pt-4">
//                         <div class="col">
//                             <label for="agency">Agency</label>
//                             <select
//                                 name="agency"
//                                 value={ this.state.agency }
//                                 onChange={ this.handleChange }
//                                 class="form-control"
//                             >
//                                 <option disabled selected value="">
//                                     Select a value
//                                 </option>
//                                 <option value="Albuquerque Police Department">Albuquerque Police Department</option>
//                                 <option value="Bernalillo County Sheriff's Office">Bernalillo County Sheriff's Office</option>
//                                 <option value="New Mexico State Police">New Mexico State Police</option>
//                                 <option value="UNM Police Department">UNM Police Department</option>
//                                 <option value="Isleta Police Department">Isleta Police Department</option>
//                                 <option value="Laguna Police Department">Laguna Police Department</option>
//                                 <option value="Pueblo of Sandia Police Department">Pueblo of Sandia Police Department</option>
//                                 <option value="Albuquerque Fire Department">AFR</option>
//                                 <option value="Albuquerque Public Schools Police Department">Albuquerque Public Schools Police Department</option>
//                                 <option value="Rio Rancho Police Department">Rio Rancho Police Department</option>
//                                 <option value="Office of the Attorney General">Office of the Attorney General</option>
//                                 <option value="2nd District Crime Strategies Unit">2nd District Crime Strategies Unit</option>
//                                 <option value="Other">Other</option>


//                             </select>
//                         </div>
//                         <div class="col">
//                             <label for="lea_number">LEA Number</label>
//                             <input
//                                 type="text"
//                                 name="lea_number"
//                                 value={ this.state.lea_number }
//                                 onChange={ this.handleChange }
//                                 class="form-control"
//                             />
//                         </div>


//                         <div class="col">
//                             <label for="agent">Agent</label>
//                             <input type="text" name="agent" value={ this.state.agent } onChange={ this.handleChange } class="form-control" />
//                         </div>
//                     </div>
//                     <div class="row pt-4">
//                         <div class="col-2 pt-2">
//                             <div class="form-check">
//                                 <input
//                                     class="form-check-input"
//                                     type="checkbox"
//                                     onChange={ this.handleChange }
//                                     checked={ this.state.family_violence }
//                                     name="family_violence"
//                                 />
//                                 <small class="form-check-label" for="family_violence">
//                                     Family violence
//                                 </small>
//                             </div>
//                         </div>
//                         <div class="col-2 form-group pt-2">
//                             <div class="form-check">
//                                 <input
//                                     class="form-check-input"
//                                     type="checkbox"
//                                     checked={ this.state.felony_warrant }
//                                     onChange={ this.handleChange }
//                                     name="felony_warrant"
//                                 />
//                                 <small class="form-check-label" for="felony_warrant">
//                                     Felony warrant
//                                 </small>
//                             </div>
//                         </div>
//                     </div>

//                     <div class="row pt-4">
//                         <div class="col">
//                             <input
//                                 type="button"
//                                 value="Save"
//                                 class="btn btn-primary"
//                                 onClick={ (e) => {
//                                     this.handleSubmit(e);
//                                 } }
//                             />
//                         </div>
//                     </div>
//                 </form>
//             </>
//         );
//     }
// }

// export default NewCase;