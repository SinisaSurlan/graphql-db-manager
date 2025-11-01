const users = [
    {
        id: 1,
        name: "sinisa",
        email: "sinisa@gmail.com"
    },
    {
        id: 2,
        name: "sasa",
        email: "sasa@gmail.com"
    }
];

export const resolvers = {
    Query: {
        users: () => users,
    },
};