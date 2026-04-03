"use client";
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { ReactNode } from "react";

const client = new ApolloClient({
  link: new HttpLink({
    uri: "http://localhost:4000",
  }),
  cache: new InMemoryCache(),
});

type childrenType = {
  children: ReactNode;
};

function GraphQLProvider({ children }: childrenType) {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}

export default GraphQLProvider;
