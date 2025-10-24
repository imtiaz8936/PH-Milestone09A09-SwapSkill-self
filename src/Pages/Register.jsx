import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Contexts/AuthContext/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {

    const { createUser } = use(AuthContext);

    const handleCreateUser = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        createUser(email, password)
            .then((userCredential) => {
                toast.success('You Successfully Registered in SWAPSKILL')
                console.log(userCredential.user);
            })
            .catch((error) => {
                toast.error(error);
            });

    }

    return (
        <div className='max-w-7xl mx-auto flex justify-center items-center mt-30'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <form onSubmit={handleCreateUser}>
                        <fieldset className="fieldset">
                            <label className="label text-semibold text-[16px]">Name</label>
                            <input type="text" name='name' className="input" placeholder="Name" />
                            <label className="label text-semibold text-[16px]">Email</label>
                            <input type="email" name='email' className="input" placeholder="Email" />
                            <label className="label text-semibold text-[16px]">PhotoURL</label>
                            <input type="text" name='PhotoURL' className="input" placeholder="PhotoURL" />
                            <label className="label text-semibold text-[16px]">Password</label>
                            <input type="password" name='password' className="input" placeholder="Password" />
                            <div>
                                <p className='flex flex-inline gap-4 font-semibold text-[14px]'>Already have an account?
                                    <Link to='/auth/login' className='text-red-500 underline'>Login</Link>
                                </p>
                            </div>
                            <button type='submit' className="btn btn-neutral mt-4">Register</button>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;