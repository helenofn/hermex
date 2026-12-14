import { graphql } from "@/gql";

export const LoginWithGoogleMutation = graphql(`
  mutation LoginWithGoogle($idToken: String!) {
    loginWithGoogle(idToken: $idToken) {
      accessToken
      expiresAt
      user {
        id
      }
    }
  }
`);

export const MeQuery = graphql(`
  query Me {
    me {
      id
      name
      email
      picture
      createdAt
    }
  }
`);
