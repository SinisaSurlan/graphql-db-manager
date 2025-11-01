import graphql from "graphql-tag";

export const typeDefs = graphql`
    # This "User" type defines the queryable fields for every user in our data source.
    type User {
        id: ID!
        name: String!
        email: String!
    }
    # The "Query" type is special: it lists all of the available queries that
    # clients can execute, along with the return type for each. In this
    # case, the "books" query returns an array of zero or more Books (defined above).
    type Query {
        users: [User]
        filterUsers(name: String, email: String): [User!]
    }
    # This "Mutation" type defines the mutations that can be performed
    type Mutation {
        registerUser(name: String!, email: String!): User,
        deleteUser(id: ID!): User
    }
`