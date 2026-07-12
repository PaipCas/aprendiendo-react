import './App.css';
import { TwitterFollowCard } from './TwitterFollowCard';

const users = [
	{
		userName: 'paipcas',
		name: 'Felipe Castrillón',
		isFollowing: true
	},
	{
		userName: 'midudev',
		name: 'Miguel Durán',
		isFollowing: false
	},
	{
		userName: 'pheralb',
		name: 'Pablo Heraldo',
		isFollowing: false
	},
	{
		userName: 'tmchein',
		name: 'Juan Rojas',
		isFollowing: false
	}
];

export const App = () => {
	return (
		<section className='app'>
			{users.map(user => {
				const { userName, name, isFollowing } = user;
				return (
					<TwitterFollowCard userName={userName} initialIsFollowing={isFollowing} key={userName}>{name}</TwitterFollowCard>
				);
			})}
		</section >
	);
};