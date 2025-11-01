import User from "../models/User.js";
import { Op } from "sequelize";

export const resolvers = {
    Query: {
        users: async () => {
            const allUsers = await User.findAll();
            return allUsers; 
        },
        filterUsers: async (_parent, args) => {
            const filter = {};
            if (args.name) filter.name = { [Op.like]: `%${args.name}%` };
            if (args.email) filter.email = { [Op.like]: `%${args.email}%` };

            return await User.findAll({ where: filter });
        }
    },
    Mutation: {
    registerUser: async (_parent, args) => {
      const { name, email } = args;

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!emailRegex.test(email)) throw new Error('Invalid email');

      const emailExists = await User.findOne({ where: { email } });
      if(emailExists) throw new Error('Email already exists');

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