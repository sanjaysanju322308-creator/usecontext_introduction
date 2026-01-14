import React, { useContext } from 'react';
import ComponentF from './ComponentF'
import { EmailContext, UserContext } from '../App';

export default function ComponentE() {

  const username = useContext(UserContext);
  const email = useContext(EmailContext);

  return (
    <div>
      <h1>
        My Name is {username} and my emai is {email} ,
      </h1>
    </div>
  )
}
