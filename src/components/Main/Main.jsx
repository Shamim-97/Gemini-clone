
// import React, { useContext } from 'react'
// import './Main.css'
// import { assets } from '../../assets/assets'
// import { Context } from '../../context/context'

// //import React, { useState } from 'react';


// const Main = () => {
//   const {onSent,recentPrompt,showResult,loading,resultData,setInput,input} = useContext(Context)
//   return (
//     <div className='main'>
//      <div className="nav">
//       <p>Gemini</p>
//       <img src={assets.user_icon} alt="" />
//      </div>
//      <div className="main-container">
//       {!showResult ?
//       <>
//       <div className="greet">
//         <p><span>Hello,Shamim.</span></p>
//         <p>How can I help you tody?</p>
//       </div>
//       <div className="cards">

//         <div className="card">
//           <p>Suggest me some islamic books</p>
//           <img src={assets.compass_icon} alt="" />
//         </div>

//         <div className="card">
//           <p>Tell me about weDevs</p>
//           <img src={assets.bulb_icon} alt="" />
//         </div>

//         <div className="card">
//           <p>Suggest me some islamic Songs</p>
//           <img src={assets.message_icon} alt="" />
//         </div>

// <div className="card">
//           <p>Suggest me some islamic writter name</p>
//           <img src={assets.code_icon} alt="" />
//         </div>

//       </div>
//       </>
//       :
//       <div className="result">
//        <div className="result-title">
//         <img src={assets.user_icon} alt="" />
//         <p>{recentPrompt}</p>
//        </div>
//        <div className="resultdata">
//         <img src={assets.gemini_icon} alt="" />
//         {
//           loading
//           ?<div className="loader">
//             <hr />
//             <hr />
//             <hr />
//           </div>
//         :<p dangerouslySetInnerHTML={{__html:resultData}}></p>
// }
//        </div>
//       </div>
//       }
      

//       <div className="main-bottom">
//         <div className="search-box">
//           <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" placeholder='Enter a prompt here' />
//           <div>
//             <img src={assets.gallery_icon} alt="" />
//             <img src={assets.mic_icon} alt="" />
//             <img onClick={()=>onSent()} src={assets.send_icon} alt="" />
//           </div>
//         </div>
//          <p className="bottom-info">
//             Hi! I am Gemini Clone, a AI that helps peoples with their question. I was trained on lot of data, including books, websits and others. Sometimes I get things wrong or don't understood what you mean clearly.
//           </p>
//       </div>
//      </div>
//     </div>
//   )
// }

// export default Main
import React, { useContext } from 'react'
import './Main.css'
import { assets } from '../../assets/assets'
import { Context } from '../../context/context'

const Main = () => {
  const {onSent,recentPrompt,showResult,loading,resultData,setInput,input} = useContext(Context)
  
  return (
    <div className='main'>
     <div className="nav">
      <p>Gemini</p>
      <img src={assets.user_icon} alt="" />
     </div>
     <div className="main-container">
      {!showResult ?
      <>
      <div className="greet">
        <p><span>Hello,Shamim.</span></p>
        <p>How can I help you today?</p>
      </div>
      <div className="cards">

        <div className="card" onClick={() => onSent("Suggest me some islamic books")}>
          <p>Suggest me some islamic books</p>
          <img src={assets.compass_icon} alt="" />
        </div>

        <div className="card" onClick={() => onSent("Tell me about weDevs")}>
          <p>Tell me about weDevs</p>
          <img src={assets.bulb_icon} alt="" />
        </div>

        <div className="card" onClick={() => onSent("Suggest me some islamic Songs")}>
          <p>Suggest me some islamic Songs</p>
          <img src={assets.message_icon} alt="" />
        </div>

        <div className="card" onClick={() => onSent("Suggest me some islamic writer names")}>
          <p>Suggest me some islamic writer names</p>
          <img src={assets.code_icon} alt="" />
        </div>

      </div>
      </>
      :
      <div className="result">
       <div className="result-title">
        <img src={assets.user_icon} alt="" />
        <p>{recentPrompt}</p>
       </div>
       <div className="resultdata">
        <img src={assets.gemini_icon} alt="" />
        {
          loading
          ?<div className="loader">
            <hr />
            <hr />
            <hr />
          </div>
        :<p dangerouslySetInnerHTML={{__html:resultData}}></p>
}
       </div>
      </div>
      }
      

      <div className="main-bottom">
        <div className="search-box">
          <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" placeholder='Enter a prompt here' />
          <div>
            <img src={assets.gallery_icon} alt="" />
            <img src={assets.mic_icon} alt="" />
            <img onClick={()=>onSent()} src={assets.send_icon} alt="" />
          </div>
        </div>
         <p className="bottom-info">
            Hi! I am Gemini Clone, an AI that helps people with their questions. I was trained on lots of data, including books, websites and others. Sometimes I get things wrong or don't understand what you mean clearly.
          </p>
      </div>
     </div>
    </div>
  )
}

export default Main