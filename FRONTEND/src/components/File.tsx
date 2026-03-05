import { useSearchParams } from "react-router-dom";

export default function File(  props : {title : string ,   Url : string} ){
    const [searchParms , setsearchParams] = useSearchParams();

    // function folderChange(){
    //     setsearchParams({folderId  : props.id})        
    // }
    return (
        <div  className="w-40">
            <div  onClick= {()=>{window.open(props.Url)}} className = " grid w-40 h-10 bg-gray-700 rounded text-center align-center cursor-pointer">
                <label className="cursor-pointer"> {props.title} </label>
            </div>
        </div>


    )   
}