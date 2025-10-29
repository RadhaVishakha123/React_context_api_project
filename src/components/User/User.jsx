import { useParams ,useSearchParams,useLoaderData} from "react-router-dom"
export default function User(){
    // const {userid , Username}=useParams();
    //const data=useLoaderData() data come from the loader
    const [getvalue,setvalue]=useSearchParams();
    const userid=getvalue.get("userid");
    const Username=getvalue.get("Username");
    return(
        <>
        <div className="flex flex-row justify-center w-full bg-emerald-200 h-30 p-9">
            <h1 className=" text-center mr-3">UserId:{userid}</h1>
            <h1 className=" text-center">UserId:{Username}</h1>
        </div>
        </>
    )
}
// export async function dataFetch({params}){
// // params.userid comes from URL
//   const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.userid}`);
//   if (!res.ok) throw new Error("User not found");
//   return res.json();
// }