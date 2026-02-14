import LoginForm from "./LoginForm.tsx";
import { styleLogin } from "./style.ts";

const LoginPage =  () => {
    return (
        <div className={styleLogin.styleLoginGenaral}>
            <div className={styleLogin.containerCenter}>
                <LoginForm/>
            </div>
        </div>
    )
}

export default LoginPage