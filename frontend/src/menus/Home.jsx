import { Star,ThumbsUp, MessageCircle } from "lucide-react";

export default function Home() {
  return (
    <>
    <div>
      <h1 className="text-3xl font-semibold m-5">Home</h1>
      <div className="p-6 space-y-6">
         <div className="card bg-base-100">
           <div className="card-body">
             <h1 className="card-title flex items-center gap-2">
              <img src="/images/F1.jpg" className="size-10 rounded-full object-cover" />
                Blair Kerry </h1>
              <p>You are the dream I am waiting to steal.</p>
              <p className="font-extralight text-gray-600"> I know your name,
                I have not met you but I am already in love. </p>
              <div className="flex gap-x-10"> 
                <Star /> 
                <ThumbsUp /> 
                <MessageCircle />
          </div>
        </div>
        </div>
       </div>
    </div>
    </>
  );
}
