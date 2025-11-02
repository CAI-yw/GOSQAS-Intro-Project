import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";
import { fetchAllUsers, fetchUsersByName } from "../../edgeFunctions";

export interface UserRecordRaw {
  name: string;
  date_of_birth: string | Date;
  sex: string;
  address: string;
  phone_number: number | string;
  timestamp?: string | Date;
  updatedAt?: string | Date;
}

app.http("get-all-users", {
  methods: ["GET"],
  route: "get-all-users",
  authLevel: "anonymous",
  handler: async (
    _req: HttpRequest,
    _ctx: InvocationContext
  ): Promise<HttpResponseInit> => {
    try {
      const rows: UserRecordRaw[] = await fetchAllUsers();
      return {
        status: 200,
        jsonBody: rows ?? [],
      };
    } catch (error: any) {
      return {
        status: 500,
        jsonBody: { success: false, error: error.message },
      };
    }
  },
});

app.http("get-user", {
  methods: ["GET"],
  route: "get-user",
  authLevel: "anonymous",
  handler: async (
    req: HttpRequest,
    _ctx: InvocationContext
  ): Promise<HttpResponseInit> => {
    try {
      const name = (req.query.get("name") || "").trim();

      if (!name) {
        return {
          status: 400,
          jsonBody: { success: false, error: "Query param 'name' is required" },
        };
      }

      const rows: UserRecordRaw[] = await fetchUsersByName(name);
      return {
        status: 200,
        jsonBody: rows ?? [],
      };
    } catch (error: any) {
      return {
        status: 500,
        jsonBody: { success: false, error: error.message },
      };
    }
  },
});
