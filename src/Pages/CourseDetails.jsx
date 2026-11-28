import React from 'react';
import { useParams } from 'react-router-dom';

const CourseDetails = () => {

    // this is used for dynamic rounting in react 
    const params = useParams()
    console.log(params);

  return (
    <div>
         <h1>{params.id} Course Details</h1>
    </div>
  );
}

export default CourseDetails;
