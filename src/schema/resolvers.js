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
    },
    deleteUser: async(_parent, args) => {
        const { id } = args;
        const user = await User.findByPk(id);
        if(!user) throw new Error('User not found');
        await User.destroy({ where: { id } });
        return user;
    }
  }
};