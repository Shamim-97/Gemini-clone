// import { createContext, useState } from "react";
// import runChat from "../../server";

// export const Context = createContext();

// const ContextProvider = (props) => {
//     const [input,setInput] = useState("");
//     const [recentPrompt,setRecentPrompt]= useState("");
//     const [prevPrompt,setPrevPrompt] = useState([]);
//     const [showResult,setShowResult] = useState(false);
//     const [loading,setLoading] = useState(false);
//     const [resultData,setResultData] = useState("");
//     const delayPara =(index,next)=>{
//     setTimeout(function(){
// setResultData(prev=>prev+nextWord);
//       },75*index)
//     }
//     const newChat=()=>{
//         setLoading(false)
//         setShowResult(false)
//     }
//   const onSent = async (prompt) => {
//     setResultData("")
//     setLoading(true)
//     setShowResult(true)
//     let response;
//     if(prompt!==undefined){
// response= await runChat(prompt);
// setRecentPrompt(prompt)
//     }
//     else {
//         setPrevPrompt(prev=>[...prev,input])
//         setRecentPrompt(input)
//         response=await runChat(input)
//     }
//    let responseArray = response.split("**");
//    let newArray="";
//    for(let i=0;i<responseArray.length;i++){
//     if(i===0||i%2!==1){
//         newArray+=responseArray[i];
//     }
//     else{
//        newArray+="<b>"+responseArray[i]+"</b>";
//     }
//    }
//    let newResponse2 = newArray.split("*").join("</br>")
//    setResultData(newResponse2)
//    let newResponseArray= newResponse2.split(" ");
//    for(let i=0;i<newResponseArray.length;i++){
//     const nextWord= newResponseArray[i];
//     delayPara(i,nextWord+" ")
//    }
//    setLoading(false)
//    setInput("")

//   }

//   // Remove this call from here; call onSent from consuming components
//   // onSent("what is react ls");

//   const contextValue = {
//     prevPrompt,
//     setPrevPrompt,
//     onSent,
//     setRecentPrompt,
//     recentPrompt,
//     showResult,
//     loading,
//     input,
//     setInput,
//     newChat
//   };

//   return (
//     <Context.Provider value={contextValue}>
//       {props.children}
//     </Context.Provider>
//   );
// };

// export default ContextProvider;  // <-- Export default here
import { createContext, useState } from "react";
import { GoogleGenerativeAI } from '@google/generative-ai';

export const Context = createContext();

const ContextProvider = (props) => {
    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompt, setPrevPrompt] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");

    // Your API key
    const API_KEY = "AIzaSyAIAj2WD8CDfGmLpFJcf8U3gym7V-eokoQ";

    const runChat = async (prompt) => {
        try {
            console.log('Starting API call...');
            
            if (!API_KEY || API_KEY === "YOUR_ACTUAL_API_KEY_HERE") {
                throw new Error('Please replace API_KEY with your actual Gemini API key');
            }

            console.log('API Key exists:', API_KEY.substring(0, 10) + '...');

            const genAI = new GoogleGenerativeAI(API_KEY);
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            
            console.log('Sending prompt to Gemini:', prompt);
            
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            
            console.log('Received response from Gemini:', text.substring(0, 100) + '...');
            
            return text;
        } catch (error) {
            console.error('Detailed error calling Gemini API:', {
                message: error.message,
                name: error.name,
                stack: error.stack
            });
            
            // Return error message instead of throwing
            if (error.message?.includes('API_KEY')) {
                return "❌ API Key Error: Please set your actual API key in the code";
            } else if (error.message?.includes('quota')) {
                return "❌ Quota Error: You've exceeded your API usage limit";
            } else if (error.message?.includes('model')) {
                return "❌ Model Error: The specified model is not available";
            } else if (error.message?.includes('Failed to fetch')) {
                return "❌ Network Error: Check your internet connection";
            } else {
                return `❌ Error: ${error.message}`;
            }
        }
    };

    const delayPara = (index, nextWord) => {
        setTimeout(function() {
            setResultData(prev => prev + nextWord);
        }, 75 * index)
    }

    const newChat = () => {
        setLoading(false)
        setShowResult(false)
        setResultData("")
    }

    const onSent = async (prompt) => {
        setResultData("")
        setLoading(true)
        setShowResult(true)
        
        console.log('onSent called with prompt:', prompt || input);
        
        const inputPrompt = prompt !== undefined ? prompt : input;
        
        if (prompt === undefined) {
            setPrevPrompt(prev => [...prev, input])
        }
        setRecentPrompt(inputPrompt)

        const response = await runChat(inputPrompt);
        console.log('Got response:', response);

        // Check if response is an error message
        if (response.includes('❌')) {
            setResultData(response);
            setLoading(false);
            setInput("");
            return;
        }

        // Process the response for formatting
        let responseArray = response.split("**");
        let newArray = "";
        for (let i = 0; i < responseArray.length; i++) {
            if (i === 0 || i % 2 !== 1) {
                newArray += responseArray[i];
            } else {
                newArray += "<b>" + responseArray[i] + "</b>";
            }
        }
        
        let newResponse2 = newArray.split("*").join("<br>");
        
        // Set result immediately
        setResultData(newResponse2);
        setLoading(false);
        setInput("");
    }

    const contextValue = {
        prevPrompt,
        setPrevPrompt,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
        newChat
    };

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    );
};

export default ContextProvider;
