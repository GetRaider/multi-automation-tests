import { LoginPage } from "./login.page";
import { ProtectedPage } from "./protected.page";
import { IBaseServiceArgs } from "@shared-web/services/base/base.service.types";

export interface ILoginServiceArgs extends IBaseServiceArgs {
  page: LoginPage;
  protectedPage: ProtectedPage;
}
