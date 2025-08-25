export default async function Postdetails({ postid }) {
      await new Promise(function (resolve) {
    setTimeout(() => {
      resolve();
    }, 2000);
  });
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postid}`,
    {
      cache: "no-store",
    }
  );
  const post = await response.json();
    return (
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
    );
}