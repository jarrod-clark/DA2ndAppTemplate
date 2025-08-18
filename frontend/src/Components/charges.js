// import React from 'react';
// import $ from 'jquery'; // Ensure jQuery is imported if not already available

// class Charges extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       autocomplete_list: [], // Initialize state for autocomplete data
//     };
//   }

//   // Mock API function to simulate initialize_charges
//   mockInitializeCharges() {
//     return new Promise((resolve) => {
//       // Simulated autocomplete data (replace with your expected data structure)
//       const mockData = [
//         { name: 'Charge 1' },
//         { name: 'Charge 2' },
//         { name: 'Charge 3' },
//         { name: 'Charge 4' },
//       ];
//       // Simulate a slight delay to mimic network request
//       setTimeout(() => resolve(mockData), 500);
//     });
//   }

//   componentDidMount() {
//     // Simulate the google.script.run call with a mock API
//     this.mockInitializeCharges()
//       .then((autocomplete_list) => {
//         this.setState({ autocomplete_list });
//         $(`.${this.props.name}`).typeahead({
//           source: autocomplete_list,
//           items: 30,
//           autoSelect: false,
//           selectOnBlur: false,
//           fitToElement: true,
//           afterSelect: (item) => {
//             this.props.onChange({ target: { name: this.props.name, value: item.name } });
//           },
//         });
//       })
//       .catch((error) => {
//         console.error('Error loading autocomplete data:', error);
//       });

//     // REPLACE WITH SOMETHING LIKE THIS
//     //   componentDidMount() {
//     //     fetch('https://your-intranet-api/charges', {
//     //       method: 'GET',
//     //       headers: {
//     //         'Content-Type': 'application/json',
//     //         // Add authentication headers if needed
//     //       },
//     //     })
//     //       .then((response) => response.json())
//     //       .then((autocomplete_list) => {
//     //         this.setState({ autocomplete_list });
//     //         $(`.${this.props.name}`).typeahead({
//     //           source: autocomplete_list,
//     //           items: 30,
//     //           autoSelect: false,
//     //           selectOnBlur: false,
//     //           fitToElement: true,
//     //           afterSelect: (item) => {
//     //             this.props.onChange({ target: { name: this.props.name, value: item.name } });
//     //           },
//     //         });
//     //       })
//     //       .catch((error) => {
//     //         console.error('Error loading charges:', error);
//     //       });
//     //   }

//   }

//   render() {
//     return (
//       <>
//         <input
//           type={this.props.type}
//           name={this.props.name}
//           value={this.props.value}
//           onChange={(e) => this.props.onChange(e)}
//           className={`${this.props.name} form-control`}
//         />
//       </>
//     );
//   }
// }

// export default Charges;