import { useParams, Link } from 'react-router-dom'

// Import all photos from the Adv photos folder
import photo1 from '../assets/Adv photos/0b1aa852-5596-46af-b9bc-7eaf8d344286.jpg'
import photo2 from '../assets/Adv photos/0d321f48-4faa-4453-a6c9-2b65b62ca34f.jpg'
import photo3 from '../assets/Adv photos/0e09e9db-eadc-45f0-b5b8-ba2f2119124a.jpg'
import photo4 from '../assets/Adv photos/0f5ca8a5-cf4a-47c2-b788-f4eca5a4a859.jpg'
import photo5 from '../assets/Adv photos/19a78edd-929d-4383-8dd0-7febab8ed5df.jpg'
import photo6 from '../assets/Adv photos/1e8e9664-4cf5-4b2b-8165-b8514fba6848.jpg'
import photo7 from '../assets/Adv photos/277e71d1-444d-428d-9d3e-5c44258cb78a.jpg'
import photo8 from '../assets/Adv photos/33880aad-b7f8-408b-b487-bbe2fa2d4cc2.jpg'
import photo9 from '../assets/Adv photos/3c861e77-c005-4c02-88f7-660cd8dd863a.jpg'
import photo10 from '../assets/Adv photos/3ec1a0af-3f0d-43bc-8cd7-c688c246fe37.jpg'

function PracticeAreaDetail() {
	const { id } = useParams()

	const practiceAreas = [
		{
			id: 1,
			title: "CRIMINAL LAW",
			description: "Criminal law deals with offences, their prosecution, and the legal consequences that follow. At Judicioworks Advocates and Associates, our criminal law practice extends before the courts of Delhi, Ghaziabad, and Gautam Buddha Nagar. Matters arising from Indirapuram, Vaishali, and Vasundhara fall within the jurisdiction of the Ghaziabad courts, while cases from Noida, Greater Noida, and Greater Noida West are taken up before the courts of Gautam Buddha Nagar. Our advocates handle a broad spectrum of criminal cases, including serious charges such as rape, dowry death, and dowry harassment, as well as matters like traffic challans, narcotics-related offences, assault, theft, white-collar crimes, and juvenile cases. With considerable experience in criminal defence and a deep understanding of substantive and procedural law, we are committed to protecting the rights of individuals accused and ensuring due process at every stage of the proceedings.",
			image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop",
			services: ["Criminal Defense", "Prosecution", "Rights Protection", "Case Handling", "Legal Representation"]
		},
		{
			id: 2,
			title: "CIVIL LAW",
			description: "At Judicioworks Advocates and Associates, our practice in civil law covers a wide spectrum of disputes and legal concerns affecting both individuals and businesses. Civil law matters may include contracts, property disputes, family law, personal injury claims, among others. Our team is dedicated to offering informed guidance and effective representation, ensuring that each matter is approached with due care and attention to its unique circumstances. From resolving contractual issues to addressing family law concerns or pursuing rightful claims, we assist clients before the Ld. District Courts of Ghaziabad (which includes Indirapuram, Vasundhara, and Vaishali) and in Gautam Buddha Nagar (which includes Noida, Greater Noida, and Greater Noida West), as well as before the Hon'ble High Courts and the Hon'ble Supreme Court of India.",
			image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
			services: ["Contract Disputes", "Property Disputes", "Personal Injury", "Legal Representation", "Dispute Resolution"]
		},
		{
			id: 3,
			title: "FAMILY LAW",
			description: "At Judicioworks Advocates and Associates, we recognise the sensitive nature of family and matrimonial law matters and approach each case with both compassion and strategy. Our practice covers a wide range of family-related issues, including divorce, child custody, alimony, adoption, and matters arising from domestic concerns. We place emphasis on the well-being and best interests of our clients and their families, offering thoughtful legal advice, effective negotiation, and representation before the courts when required. We regularly assist clients before the Ld. District Courts of Ghaziabad (which includes Indirapuram, Vasundhara, and Vaishali) and in Gautam Buddha Nagar (which includes Noida, Greater Noida, and Greater Noida West), as well as before the Hon'ble High Courts and the Hon'ble Supreme Court of India.",
			image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop",
			services: ["Divorce", "Child Custody", "Alimony", "Adoption", "Domestic Violence"]
		},
		{
			id: 4,
			title: "REAL ESTATE LAW",
			description: "At Judicioworks Advocates and Associates, our real estate law practice covers matters relating to the Real Estate (Regulation and Development) Act (RERA), property disputes, and consumer protection before consumer courts. We assist clients with a wide range of concerns, including real estate transactions, drafting and reviewing contracts, and addressing disputes through negotiation, mediation, or litigation where required. Our approach is to safeguard the rights and interests of our clients by providing clear, practical, and effective legal guidance. We regularly represent clients before the Ld. District Courts of Ghaziabad (which includes Indirapuram, Vasundhara, and Vaishali) and in Gautam Buddha Nagar (which includes Noida, Greater Noida, and Greater Noida West), as well as before the Hon'ble High Courts and the Hon'ble Supreme Court of India.",
			image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop",
			services: ["RERA Compliance", "Property Transactions", "Property Disputes", "Contract Review", "Dispute Resolution"]
		},
		{
			id: 5,
			title: "CLAIM PETITIONS",
			description: "At Judicioworks Advocates and Associates, we handle a wide spectrum of claim petitions, including railway accident claims and motor accident claims. Our work in this area focuses on ensuring that individuals and families receive just and fair compensation for the losses they have suffered. From gathering relevant evidence to addressing insurance-related concerns and, where necessary, representing clients before the courts, we provide structured legal support throughout the process. We regularly represent clients before the Ld. District Courts of Ghaziabad (which includes Indirapuram, Vasundhara, and Vaishali) and in Gautam Buddha Nagar (which includes Noida, Greater Noida, and Greater Noida West), as well as before the Hon'ble High Courts and the Hon'ble Supreme Court of India.",
			image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
			services: ["Railway Claims", "Motor Accident Claims", "Insurance Negotiation", "Evidence Gathering", "Court Representation"]
		},
		{
			id: 6,
			title: "COMMERCIAL LITIGATION",
			description: "At Judicioworks Advocates and Associates, our commercial litigation practice addresses a wide range of business disputes, including recovery proceedings, cheque dishonour matters, and arbitration cases. We focus on providing structured and strategic legal solutions that align with the specific requirements of each matter. Our approach is centred on protecting commercial interests through effective representation, negotiation, and, where required, proceedings before the courts or arbitral tribunals. We regularly represent clients before the Ld. District Courts of Ghaziabad (which includes Indirapuram, Vasundhara, and Vaishali) and in Gautam Buddha Nagar (which includes Noida, Greater Noida, and Greater Noida West), as well as before the Hon'ble High Courts and the Hon'ble Supreme Court of India.",
			image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=300&fit=crop",
			services: ["Recovery Cases", "Cheque Bounce", "Arbitration", "Commercial Disputes", "Strategic Solutions"]
		},
		{
			id: 7,
			title: "CONSUMER PROTECTION LAW",
			description: "At Judicioworks Advocates and Associates, our consumer protection practice is focused on safeguarding the rights of individuals and ensuring fairness in the marketplace. We assist clients with disputes involving defective products, deficient services, and unfair trade practices. Our approach includes providing clear legal guidance, pursuing appropriate remedies, and representing clients before consumer forums and courts where required. By addressing concerns such as faulty goods, misleading advertisements, and service deficiencies, we work to secure just outcomes for consumers. We regularly represent clients before the Ld. District Courts of Ghaziabad (which includes Indirapuram, Vasundhara, and Vaishali) and in Gautam Buddha Nagar (which includes Noida, Greater Noida, and Greater Noida West), as well as before the Hon'ble High Courts and the Hon'ble Supreme Court of India.",
			image: "https://images.unsplash.com/photo-1554224154-26032cdc0c0f?w=400&h=300&fit=crop",
			services: ["Consumer Rights", "Product Defects", "Unfair Trade Practices", "Deficient Services", "Legal Advocacy"]
		},
		{
			id: 8,
			title: "LABOUR AND EMPLOYMENT LAW",
			description: "At Judicioworks Advocates and Associates, our labour and employment law practice is designed to address the concerns of both employers and employees in an evolving workplace environment. We provide guidance on a broad range of matters, including compliance with labour regulations, employment contracts, workplace disputes, wrongful termination, discrimination, and claims relating to wages or benefits. Our approach is to offer practical solutions that safeguard rights and promote fair practices, while ensuring that each matter is handled with due care and attention. We regularly represent clients before the Ld. District Courts of Ghaziabad (which includes Indirapuram, Vasundhara, and Vaishali) and in Gautam Buddha Nagar (which includes Noida, Greater Noida, and Greater Noida West), as well as before the Hon'ble High Courts and the Hon'ble Supreme Court of India.",
			image: "https://images.unsplash.com/photo-1521791136064-7986c745021b?w=400&h=300&fit=crop",
			services: ["Employment Compliance", "Wrongful Termination", "Discrimination", "Unpaid Wages", "Rights Protection"]
		},
		{
			id: 9,
			title: "CONVEYANCING AND COURT MARRIAGES",
			description: "At Judicioworks Advocates and Associates, we provide comprehensive legal services in conveyancing, legal advisory, and marriage registration. Our conveyancing practice assists clients in property transactions, ensuring that documentation, registration, and compliance requirements are handled smoothly and effectively. We also provide tailored legal advice across various areas of law, addressing individual and business needs with clarity and precision. In addition, we facilitate marriage registrations, including court marriages, by assisting clients with the necessary formalities and procedures before the Tehsil Dadri, Tehsil Ghaziabad, Sub-Registrar Office Dadri, Sub-Registrar Office Noida, and Sub-Registrar Office Ghaziabad, ensuring a seamless process in compliance with applicable legal requirements.",
			image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop",
			services: ["Conveyancing", "Property Transactions", "Court Marriages", "Marriage Registration", "Legal Advice"]
		},
		{
			id: 10,
			title: "WRIT AND SPECIAL LEAVE PETITIONS",
			description: "At Judicioworks Advocates and Associates, our practice includes handling Writ Petitions and Special Leave Petitions (SLPs) before constitutional courts. We assist clients in matters involving fundamental rights, administrative actions, and appellate reliefs. Our role encompasses drafting, filing, and presenting petitions with a focus on structured advocacy and clear legal remedies under the constitutional and statutory framework. We regularly represent clients before the Hon'ble High Courts and the Hon'ble Supreme Court of India, ensuring that each matter is pursued with diligence and precision.",
			image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
			services: ["Writ Petitions", "Special Leave Petitions", "Constitutional Reliefs", "High Court", "Supreme Court"]
		}
	]

	const practiceArea = practiceAreas.find(area => area.id === parseInt(id))

	if (!practiceArea) {
		return (
			<div className="min-h-screen bg-gray-50 py-16">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<h1 className="text-3xl font-bold text-gray-800 mb-4">Practice Area Not Found</h1>
					<p className="text-gray-600 mb-8">The requested practice area could not be found.</p>
					<Link to="/" className="bg-brand text-white px-6 py-3 rounded-lg font-medium hover:bg-brand/90 transition-colors">
						Back to Home
					</Link>
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-gray-50 py-16">
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Breadcrumb */}
				<nav className="mb-8">
					<ol className="flex items-center space-x-2 text-sm text-gray-600">
						<li><Link to="/" className="hover:text-brand transition-colors">Home</Link></li>
						<li><span className="mx-2">/</span></li>
						<li><Link to="/" className="hover:text-brand transition-colors">Practice Areas</Link></li>
						<li><span className="mx-2">/</span></li>
						<li className="text-gray-800 font-medium">{practiceArea.title}</li>
					</ol>
				</nav>

				{/* Header Section */}
				<div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
					<div className="relative">
						<img 
							src={practiceArea.image} 
							alt={practiceArea.title}
							className="w-full h-80 object-cover"
						/>
						<div className="absolute inset-0 bg-black bg-opacity-50"></div>
						<div className="absolute bottom-6 left-6">
							<h1 className="text-5xl font-bold text-white mb-3">{practiceArea.title}</h1>
							<p className="text-white/90 text-xl">Expert Legal Services</p>
						</div>
					</div>
				</div>

				{/* Content Grid */}
				<div className="grid lg:grid-cols-3 gap-8">
					{/* Main Content */}
					<div className="lg:col-span-2">
						<div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
							<h2 className="text-2xl font-bold text-gray-800 mb-6">Overview</h2>
							<p className="text-gray-700 leading-relaxed text-lg">
								{practiceArea.description}
							</p>
						</div>

						<div className="bg-white rounded-2xl shadow-lg p-8">
							<h2 className="text-2xl font-bold text-gray-800 mb-6">Why Judicioworks Advocates and Associates?</h2>
							<div className="grid md:grid-cols-2 gap-6">
								<div className="flex items-start space-x-3">
									<div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center flex-shrink-0">
										<svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
										</svg>
									</div>
									<div>
										<h3 className="font-semibold text-gray-800 mb-1">Expertise in Law</h3>
										<p className="text-gray-600 text-sm">Our team comprises advocates with substantial experience across diverse areas of practice.</p>
									</div>
								</div>
								<div className="flex items-start space-x-3">
									<div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center flex-shrink-0">
										<svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
										</svg>
									</div>
									<div>
										<h3 className="font-semibold text-gray-800 mb-1">Individualized Client Support</h3>
										<p className="text-gray-600 text-sm">We provide considered guidance and address each matter according to its specific requirements.</p>
									</div>
								</div>
								<div className="flex items-start space-x-3">
									<div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center flex-shrink-0">
										<svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
										</svg>
									</div>
									<div>
										<h3 className="font-semibold text-gray-800 mb-1">Strategic Representation</h3>
										<p className="text-gray-600 text-sm">Legal representation is approached with a focus on thorough preparation and well-structured strategy.</p>
									</div>
								</div>
								<div className="flex items-start space-x-3">
									<div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center flex-shrink-0">
										<svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
										</svg>
									</div>
									<div>
										<h3 className="font-semibold text-gray-800 mb-1">Regional Court Practice</h3>
										<p className="text-gray-600 text-sm">Regular appearance and practice before courts in Delhi, Noida, and Ghaziabad.</p>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Sidebar */}
					<div className="space-y-6">
						{/* Services */}
						<div className="bg-white rounded-2xl shadow-lg p-6">
							<h3 className="text-xl font-bold text-gray-800 mb-4">Our Services</h3>
							<ul className="space-y-3">
								{practiceArea.services.map((service, index) => (
									<li key={index} className="flex items-center space-x-3">
										<div className="w-2 h-2 bg-brand rounded-full"></div>
										<span className="text-gray-700">{service}</span>
									</li>
								))}
							</ul>
						</div>

						{/* Contact CTA */}
						<div className="bg-brand rounded-2xl p-6 text-white text-center">
							<h3 className="text-xl font-bold mb-3">In Need of Legal Assistance?</h3>
							<p className="text-white/90 mb-4">Schedule a consultation to discuss your matter with an experienced advocate.</p>
							<Link 
								to="/contact" 
								className="inline-block bg-white text-brand px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
							>
								Contact Us
							</Link>
						</div>

						{/* Back to Practice Areas */}
						<div className="bg-white rounded-2xl shadow-lg p-6 text-center">
							<Link 
								to="/" 
								className="inline-flex items-center space-x-2 text-brand hover:text-brand/80 transition-colors"
							>
								<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
								</svg>
								<span>Back to Practice Areas</span>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default PracticeAreaDetail 