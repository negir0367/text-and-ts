import next from "next";
import NextAuth from "next-auth";
import { AuthOptions } from "next-auth";
import authoption from "./options";


const handler = NextAuth(authoption)


export {handler as GET,handler as POST}