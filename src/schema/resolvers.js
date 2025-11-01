import User from "../models/User.js";

export const resolvers = {
    Query: {
        users: async () => {
            const allUsers = await User.findAll();
            return allUsers; 
        }
    },
    Mutation: {
    registerUser: async (_parent, args) => {
      const { name, email } = args;
      const newUser = await User.create({ name, email });
      return newUser; 
    }
  }
};