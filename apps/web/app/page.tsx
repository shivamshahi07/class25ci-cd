
import {client} from "@repo/db/client";


export default async function Home() {
  // const userall = await client.user.findMany();
  // console.log("uyser",userall);  
  const user = await client.user.findFirst();
  return (
    <div className="text-white" >
      {user?.username}
      {user?.password}
     
    </div>
  );
}
