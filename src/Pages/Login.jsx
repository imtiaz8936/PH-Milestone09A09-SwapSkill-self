import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext/AuthContext';
import { Link } from 'react-router';

const Login = () => {

    const authInfo = use(AuthContext);
    console.log(authInfo);

    const handleCreateUser = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log(email,password);

    }

    return (
        <div className='max-w-[1280px] mx-auto flex justify-center items-center mt-30'>

            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <form onSubmit={handleCreateUser}>
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" name='email' className="input" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" name='password' className="input" placeholder="Password" />
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button type='submit' className="btn btn-neutral mt-4">Login</button>
                            <p className='flex flex-inline gap-3 font-semibold text-[14px] mt-2'>Don't have an account?
                                <Link to='/auth/register' className='text-red-500 underline'>Register</Link>
                            </p>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;