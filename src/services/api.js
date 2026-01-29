
export const fetchUsers = async () => {

  await new Promise(res => setTimeout(res, 800));

  return {
    total: 120,
    users: [
      { id: 1, firstName: "John", lastName: "Doe", email: "john@mail.com" },
      { id: 2, firstName: "Anna", lastName: "Smith", email: "anna@mail.com" },
      { id: 3, firstName: "Alex", lastName: "Brown", email: "alex@mail.com" },
    ],
  };
};

export const fetchProducts = async () => {
  await new Promise(res => setTimeout(res, 800));

  return {
    total: 45,
    products: [],
  };
};
