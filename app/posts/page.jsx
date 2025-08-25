import Link from "next/link";

//ssg --- isg
export default async function getposts() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        next: {
            revalidate: 120,
      }
  });
    const posts = await response.json();
    
    return (
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
            {posts.map(function (post,index) {
                return (
                  <Link href={`/posts/${post.id}`} key={index}>
                    <div
                      style={{
                        width: "70%",
                        background: "gray",
                        borderRadius: "10px",
                        marginTop: "10px",
                        padding: "10px",
                      }}
                    >
                      <h3>{post.title}</h3>
                      <p>{post.body}</p>
                    </div>
                  </Link>
                );
            })}
      </div>
  )
}
