import React, { useState } from "react";
import * as Auth from '@aws-amplify/auth';

const SignUp = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');

    const signUp = async () => {
        try {
            const user = await Auth.signUp({
                username,
                password,
                attributes: {
                    email
                }
            });
            console.log(user);
        } catch (error) {
            console.log('Error signing up: ', error);
        }
    };

    /* async function signUp(username, password, email) {
        try {
          const { user } = await Auth.signUp({
            username,
            password,
            attributes: {
              email
            }
          });
          console.log('Sign up successful:', user);
        } catch (error) {
          console.error('Error signing up:', error);
        }
      } */

    return(
        <div>
            <input 
                placeholder="Username"
                onChange={ (e) => setUsername(e.target.value)}
            />
            <input
                placeholder="Password"
                type="password"
                onChange={ (e) => setPassword(e.target.value)} 
            />
            <input 
                type="email"
                name="email"
                placeholder="Email"
                onChange={ (e) => setEmail(e.target.value)}
            />
            <button onClick={signUp}>Sign Up</button>
        </div>
    );

};

export default SignUp;