// Define a type for the options
interface SelectOption {
    id: number;
    title: string;
  }
  
  // Create typed arrays for gender and country options
  export const selectGender: SelectOption[] = [
    { id: 1, title: "Male" },
    { id: 2, title: "Female" },
    { id: 3, title: "Others" },
  ];
  
  export const selectCountry: SelectOption[] = [
    { id: 1, title: "Bangladesh" },
    { id: 2, title: "India" },
    { id: 3, title: "Pakistan" },
  ];

  export const selectPaymentMethod: SelectOption[] = [
    { id: 1, title: "DBBL" },
    { id: 2, title: "Bkash" },
    { id: 3, title: "Rocket" },
  ];
  
  