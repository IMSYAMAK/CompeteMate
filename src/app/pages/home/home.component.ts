import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule} from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    RouterModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  featuredCompetitions = [
    { id: 1, title: 'AI Hackathon 2025', description: 'Build the next breakthrough AI model', prize: '₹5,00,000', endsIn: 'Ends in 12 days', image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=1974' },
    { id: 2, title: 'National Coding Championship', description: 'Compete with top coders across India', prize: '₹3,00,000', endsIn: 'Ends in 8 days', image: 'https://images.unsplash.com/photo-1534665482403-a909d5d57c77?q=80&w=1974' },
    { id: 3, title: 'Robotics Challenge', description: 'Design autonomous robots for real-world tasks', prize: '₹4,50,000', endsIn: 'Ends in 25 days', image: 'https://images.unsplash.com/photo-1581093458791-9d6c0e7d9f1f?q=80&w=1974' },
    { id: 4, title: 'Blockchain Innovate', description: 'Revolutionize finance with blockchain', prize: '₹2,50,000', endsIn: 'Ends in 18 days', image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1974' },
    { id: 5, title: 'Data Science Duel', description: 'Predict the future with your ML models', prize: '₹3,80,000', endsIn: 'Ends in 15 days', image: 'https://images.unsplash.com/photo-1551288048-b1ad2c8c7e9c?q=80&w=1974' },
    { id: 6, title: 'Cybersecurity CTF', description: 'Hack ethically and win big', prize: '₹4,00,000', endsIn: 'Ends in 20 days', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1974' }
  ];

  steps = [
    { title: 'Register', desc: 'Create your free account in seconds' },
    { title: 'Browse & Join', desc: 'Explore competitions and register' },
    { title: 'Submit Solution', desc: 'Upload your project before deadline' },
    { title: 'Win Prizes', desc: 'Get ranked and win cash & swag' }
  ];

  pastWinners = [
    { name: 'Arjun Mehta', competition: 'AI Hackathon 2024', year: '2024', prize: '1st Place • ₹5L', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { name: 'Priya Sharma', competition: 'National Coding 2024', year: '2024', prize: '1st Place • ₹3L', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { name: 'Rahul Verma', competition: 'Robotics Challenge', year: '2023', prize: '1st Place • ₹4.5L', avatar: 'https://randomuser.me/api/portraits/men/46.jpg' },
    { name: 'Sneha Kapoor', competition: 'Blockchain Innovate', year: '2023', prize: '2nd Place • ₹2L', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' }
  ];
}
