import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const Interests = ({ user, onSubmitInterests, loading }) => {
  const [studentName, setStudentName] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (user?.name) {
      setStudentName(user.name);
      return;
    }

    const savedStudent = localStorage.getItem("raaheeStudent");
    if (savedStudent) {
      const parsedStudent = JSON.parse(savedStudent);
      if (parsedStudent?.name) {
        setStudentName(parsedStudent.name);
      }
    }
  }, [user]);

  const onSubmit = (data) => {
    const interestPayload = {
      stream: data.stream,
      interests: data.interests,
      sector: data.sector,
    };

    localStorage.setItem("raaheeInterests", JSON.stringify(interestPayload));

    if (onSubmitInterests) {
      onSubmitInterests(interestPayload);
    }
  };

  return (
    <section className="pt-20 pb-20 px-4 py-8 sm:py-14 flex items-center justify-center bg-white overflow-x-hidden">
      <div className="w-full max-w-3xl mx-auto  bg-cyan-50 p-5 sm:p-8 rounded-2xl shadow-md border border-cyan-50">
        <h1 className="text-xl sm:text-2xlfont-bold text-center text-cyan-950 mb-5 wrap-break-word">
          {studentName
            ? `Hey ${studentName}, Select your stream and tell us your interests`
            : "12th Stream & Interests"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="stream"
              className="block text-sm font-medium text-black mb-1"
            >
              12th Stream
            </label>
            <select
              id="stream"
              defaultValue=""
              {...register("stream", { required: "Please select your stream" })}
              className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm border border-cyan-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-cyan-900"
            >
              <option value="" disabled>
                Select Stream
              </option>
              <option value="PCM">PCM</option>
              <option value="PCB">PCB</option>
              <option value="Commerce">Commerce</option>
              <option value="Humanities">Humanities</option>
            </select>
            {errors.stream && (
              <p className="text-red-600 text-xs mt-1">
                {errors.stream.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="interests"
              className="block text-sm font-medium text-black mb-1"
            >
              Career Interests
            </label>
            <input
              id="interests"
              type="text"
              placeholder="IT, Govt Exams, Finance, Design, Banking, etc."
              {...register("interests", {
                required: "Please share your interests",
              })}
              className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm border border-cyan-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-cyan-900"
            />
            {errors.interests && (
              <p className="text-red-600 text-xs mt-1">
                {errors.interests.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="sector"
              className="block text-sm font-medium text-black mb-1"
            >
              Sector Preference
            </label>
            <select
              id="sector"
              defaultValue=""
              {...register("sector", { required: "Please select a sector" })}
              className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm border border-cyan-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-cyan-900"
            
            >
              <option value="" disabled>
              Select Sector
              </option>
              <option value="Both">Both (Private & Govt)</option>
              <option value="Private">Private</option>
              <option value="Government">Government</option>
            </select>
            {errors.sector && (
              <p className="text-red-600 text-xs mt-1">
                {errors.sector.message}
              </p>
            )}
          </div>

          <div className="pt-3 flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-white font-medium px-6 py-2.5 sm:w-auto rounded-lg shadow-sm transition duration-200 cursor-pointer"
            >
              {loading ? "Generating Roadmap..." : "Generate Roadmap ↓"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Interests;





// import React from 'react'
// import {useForm} from 'react-hook-form'
// import {useNavigate} from 'react-router-dom'
// import { useEffect, useState } from 'react'

// const Interests = () => {
//   const navigate = useNavigate();
//   const [studentName, setStudentName] =useState('');
//   const {
//     register,
//     handleSubmit,
//     formState: {errors},
//   }  = useForm();
//    useEffect(()=>{
//     const savedStudent = localStorage.getItem('raaheeStudent')
//     if(savedStudent){
//       const parsedStudent = JSON.parse(savedStudent);
//       if (parsedStudent.name){
//         setStudentName(parsedStudent.name);
//       }
//     }
//    },[])

//    const onSubmit = (data)=>{
//     localStorage.setItem(
//       'raaheeInterests',
//       JSON.stringify({
//         stream:data.stream,
//         interests:data.interests,
//         sector:data.sector,
//       })
//     );
//     navigate('/roadmap')
//    };
//   return (
//     <section className='pt-32 pb-20 px-4 flex items-center justify-center bg-cyan-50'>
//       <div className='w-full max-w-lg  bg-cyan-100 p-8 rounded-2xl shadow-md border border-cyan-100'>
//         <h1 className='text-2xl font-bold text-center text-cyan-950 mb-6'>
//           {studentName?`Hey ${studentName}, Select your stream and tell us your interests`:'12th Stream & Interests'}
//         </h1>
//         <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
// <div>
//   <label htmlFor='stream'  className='block text-sm font-medium mb-1'>
// 12th Stream
//   </label>
//   <select id='stream' defaultValue=''
//   {...register('stream', {required:'Please select your stream'})}
//   className='w-full px-4 py-2.5 border border-cyan-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-cyan-900'>
// <option value='' disabled>Select Stream</option>
// <option value='PCM'>PCM</option>
// <option value='PCB'>PCB</option>
// <option value='Commerce'>Commerce</option>
// <option value='Humanities'>Humanities</option>
//   </select>
//   {errors.stream && (<p  className='text-red-600 text-xs mt-1'>{errors.stream.message}</p>)}
// </div>
// <div>
//   <label htmlFor='interests'  className='block text-sm font-medium mb-1'>Career Interests</label>
//   <input id='interests' type='text' placeholder='IT, Govt Exams, Finance, Design' className='w-full px-4 py-2.5 bg-white border border-cyan-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-900'
//   {...register('interests', {required:'Please share your interests'})}/>
//   {errors.interests && (<p className='text-red-600 text-xs mt-1'>{errors.interests.message}</p>)}
// </div>
// <div>
//   <label htmlFor='sector' className='block text-sm font-medium mb-1'>Sector Preference</label>
//   <select id='sector' defaultValue=''
//   {...register("sector",{required:'Please select a sector'})}
//   className='w-full px-4 py-2.5 border border-cyan-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-cyan-900' >
//     <option value='' disabled>Select Sector</option>
//     <option value='Both'>Both(Private & Govt)</option>
//     <option value='Private'>Private</option>
//     <option value='Government'>Government</option>
//   </select>
// </div>
// <div className='pt-3 flex justify-center'>
//   <button type='submit' className='bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-6 py-2.5 rounded-lg cursor-pointer'>
//     Continue to Roadmap
//   </button>
// </div>
//         </form>
//       </div>
      
//     </section>
//   )
// }

// export default Interests
