import { Component } from "@angular/core";

@Component({
    selector: "discussions-page",
    standalone: true,
    styleUrl: "./discussions.scss",
    templateUrl: "./discussions.html"
})
export default class Discussions
{
    public discussions = [
        {
            id: 1,
            title: "How to make a computers",
            description: "I don't know how",
            username: "John Doe",
            profileImage:  "https://media.istockphoto.com/id/1206481835/photo/a-duck-near-the-river.jpg?s=612x612&w=0&k=20&c=8OtqVUwCtoNKmnAoSHDuUQpCuljVHBvP4biRp2mUNR4="
        },
        {
            id: 2,
            title: "Whats' a pointer",
            description: "I don't know what that is. Sounds like witchcraft",
            username: "Jane Doe",
            profileImage:  "https://media.istockphoto.com/id/1206481835/photo/a-duck-near-the-river.jpg?s=612x612&w=0&k=20&c=8OtqVUwCtoNKmnAoSHDuUQpCuljVHBvP4biRp2mUNR4="
        },
        {
            id: 3,
            title: "I'm new. How do I start learning to code?",
            description: "I wanna learn to code",
            username: "Kevin",
            profileImage:  "https://media.istockphoto.com/id/1206481835/photo/a-duck-near-the-river.jpg?s=612x612&w=0&k=20&c=8OtqVUwCtoNKmnAoSHDuUQpCuljVHBvP4biRp2mUNR4="
        }
    ]
}