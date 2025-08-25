//ssg===ssr
import Postdetails from "@/app/components/Postdetails";
import { Suspense } from "react";
export default async function id({ params }) {

  const postid = params.id;
  return (
    <div>
      <h1>hello post here</h1>
      <Suspense>
        <Postdetails postid={postid} />
      </Suspense>
    </div>
  );
}
