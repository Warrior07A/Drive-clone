import { useSearchParams } from "react-router-dom";

export default function File(  props : {title : string ,   Url : string} ){
    const [searchParms , setsearchParams] = useSearchParams();

    // function folderChange(){
    //     setsearchParams({folderId  : props.id})        
    // }
    return (
        <div >
            <div  className = " w-40 h-10 bg-gray-700 rounded text-center align-center cursor-pointer">
                <label className="pointer-cursor"> {props.title} </label>
            </div>
        </div>


    )   
}