import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

// in memory db
const books = [
  {
    title: "The Awakening",
    author: "Kate Chopin",
  },
  {
    title: "City of Glass",
    author: "Paul Auster",
  },
];

const typeDefs = `
  type Book {
    title: String
    author: String
  }

  type Query {
    books: [Book]
    bookById(id: ID!): String
  }
`;

const resolvers = {
  Query: {
    books: () => books,
    bookById: (_, args) => {
      console.log(args);
      return "fdksfkjs";
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀  Server ready at: ${url}`);
