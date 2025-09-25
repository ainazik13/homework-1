import React from "react"
import PostsList from "./features/posts/PostsList.jsx"

export default function App() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Посты</h1>
            <PostsList />
        </div>
    )
}
