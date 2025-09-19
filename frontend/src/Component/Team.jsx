// Import team member photos
import rishabhPhoto from '../assets/Rishab Manhotra.jpeg'
import gajendraPhoto from '../assets/GAJENDRA SINGH ARYA .jpg'
import raghavPhoto from '../assets/RAGHAV SEHGAL .jpg'
import jaskaranPhoto from '../assets/JASKARAN SINGH BHANDARI .jpg'

function Team() {
	const teamMembers = [
		{
			id: 1,
			name: "RISHABH MALHOTRA",
			title: "ADVOCATE & FOUNDER",
			role: "FOUNDER",
			image: rishabhPhoto,
			description: ""
		},
		{
			id: 2,
			name: "GAJENDRA SINGH ARYA",
			title: "ADVOCATE",
			role: "MENTOR",
			image: gajendraPhoto,
			description: ""
		},
		{
			id: 3,
			name: "RAGHAV SEHGAL",
			title: "ADVOCATE",
			role: "ASSOCIATE",
			image: raghavPhoto,
			description: ""
		},
		{
			id: 4,
			name: "JASKARAN SINGH BHANDARI",
			title: "ADVOCATE",
			role: "ASSOCIATE",
			image: jaskaranPhoto,
			description: ""
		},
		{
			id: 5,
			name: "AFTAB AHMAD",
			title: "ADVOCATE",
			role: "ASSOCIATE",
			image: rishabhPhoto,
			description: ""
		},
	]

	return (
		<div style={{ backgroundColor: '#8b8b8b', minHeight: '100vh' }}>
			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
			<h2 className="text-4xl font-bold text-center text-gray-800 mb-16">TEAM MEMBERS</h2>
			
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				{teamMembers.map((member) => (
					<div key={member.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
						<div className="relative">
							<img 
								src={member.image} 
								alt={member.name}
								className="w-full h-80 object-cover"
							/>
							<div className="absolute top-4 right-4 bg-brand text-white px-3 py-1 rounded-full text-sm font-medium">
								{member.role}
							</div>
						</div>
						<div className="p-6 text-center">
							<h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
							<p className="text-brand font-semibold mb-2">{member.title}</p>
							<p className="text-gray-600 leading-relaxed">{member.description}</p>
						</div>
					</div>
				))}
			</div>
		</section>
		</div>
	)
}

export default Team 