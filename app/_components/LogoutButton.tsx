import { logout } from "../(auth)/actions";

export default function LogoutButton() {
  return (
    <form>
      <button
  formAction={logout}
  className="btn-primary"
>
  Log out
</button>
    </form>
  );
}

