import { useEffect, useState } from "react"

export default function Users() {
    const [usersData, setUsersData] = useState([])
    const [commentsData, setCommentsData] = useState([])
    const [postsData, setPostsData] = useState([])

    useEffect(() => {
        getUsers();
        getComments();
        getPosts();
    }, [])

    async function getUsers() {
        const url = "http://localhost:3000/users"
        let response = await fetch(url)
        response = await response.json()
        // console.log(response)
        setUsersData(response)
    }
    async function getComments() {
        const url = "http://localhost:3000/comments"
        let comments = await fetch(url)
        comments = await comments.json()
        // console.log(comments)
        setCommentsData(comments)
    }
    async function getPosts() {
        const url = "http://localhost:3000/posts"
        let posts = await fetch(url)
        posts = await posts.json()
        // console.log(posts)
        setPostsData(posts)
    }

    // console.log(usersData)
    return (
        <div>
            <h1>Users From API</h1>
            <h2>Name : Age</h2>

            {usersData && usersData.map((user) => (
                <p key={user.id}> {user.name} {user.email} : {user.age} </p>
            )
            )}
            <br />
            <h1>Posts</h1>

            {postsData && postsData.map((post) => (
                <p key={post.id}> {post.title} </p>
            ))}
            <br />
            <h1>Comments</h1>
            {commentsData && commentsData.map((comment) => (
                <p key={comment.id}> {comment.text} </p>
            ))}

        </div>
    )
}