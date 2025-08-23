import React, {useState} from "react";
import ImageSwiper from "../ImageSwiper/ImageSwiper";
import { 
  FaDumbbell, 
  FaHeart, 
  FaBolt,
  FaUsers,
  FaStar,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaPhone,
  FaEnvelope,
  FaCertificate,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaFilter,
  FaMedal,
  FaGraduationCap
} from 'react-icons/fa';

const Team = () => {
  const slides = [
    { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "Team" },
    { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "Team" },
    { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "Team" },
  ];

   const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  
    const specialties = ['All', 'Strength Training', 'Cardio', 'Yoga', 'HIIT', 'Personal Training', 'Nutrition'];
  
    const trainersData = [
      {
        id: 1,
        name: 'Sarah Chen',
        title: 'Lead Yoga Instructor',
        specialty: 'Yoga',
        experience: '8 years',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face',
        bio: 'Certified yoga instructor with expertise in Hatha and Vinyasa styles. Passionate about helping clients find balance.',
        certifications: ['RYT-500', 'Prenatal Yoga', 'Meditation Teacher'],
        specialties: ['Vinyasa Flow', 'Power Yoga', 'Meditation'],
        availability: ['Mon-Wed-Fri: 6AM-12PM', 'Sat-Sun: 8AM-2PM'],
        contact: { phone: '+91-9876543210', email: 'sarah@fitzone.com' },
        social: { instagram: '@sarahyoga', facebook: 'sarah.chen.yoga', twitter: '@sarahyogaguru' },
        achievements: ['Best Instructor 2023', '1000+ Students Trained', 'Yoga Alliance Certified']
      },
      {
        id: 2,
        name: 'Mike Johnson',
        title: 'HIIT & Strength Coach',
        specialty: 'HIIT',
        experience: '6 years',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1567013127542-490d757e51cd?w=300&h=300&fit=crop&crop=face',
        bio: 'Former athlete turned fitness coach. Specializes in high-intensity training and strength building.',
        certifications: ['ACSM-CPT', 'CrossFit Level 2', 'Nutrition Specialist'],
        specialties: ['HIIT Training', 'Functional Fitness', 'Athletic Performance'],
        availability: ['Tue-Thu-Sat: 5AM-1PM', 'Mon-Wed: 4PM-8PM'],
        contact: { phone: '+91-9876543211', email: 'mike@fitzone.com' },
        social: { instagram: '@mikefitness', facebook: 'mike.johnson.fit', twitter: '@coachmikefit' },
        achievements: ['Trainer of the Year 2022', 'Former State Athlete', '500+ Transformations']
      },
      {
        id: 3,
        name: 'Emma Wilson',
        title: 'Cardio & Weight Loss Specialist',
        specialty: 'Cardio',
        experience: '5 years',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop&crop=face',
        bio: 'Dedicated cardio specialist helping clients achieve their weight loss and endurance goals.',
        certifications: ['NASM-CPT', 'Weight Management Specialist', 'Group Fitness'],
        specialties: ['Cardio Training', 'Weight Loss', 'Endurance Building'],
        availability: ['Mon-Fri: 6AM-2PM', 'Sat: 7AM-12PM'],
        contact: { phone: '+91-9876543212', email: 'emma@fitzone.com' },
        social: { instagram: '@emmacardio', facebook: 'emma.wilson.fitness', twitter: '@emmafitnesscoach' },
        achievements: ['Weight Loss Expert', '300+ Success Stories', 'Marathon Finisher']
      },
      {
        id: 4,
        name: 'Alex Rivera',
        title: 'Personal Training Director',
        specialty: 'Personal Training',
        experience: '10 years',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=face',
        bio: 'Experienced personal trainer with a holistic approach to fitness and lifestyle transformation.',
        certifications: ['NSCA-CSCS', 'Corrective Exercise', 'Behavioral Change Specialist'],
        specialties: ['Personal Training', 'Corrective Exercise', 'Lifestyle Coaching'],
        availability: ['Mon-Sat: 5AM-8PM', 'Sunday: By Appointment'],
        contact: { phone: '+91-9876543213', email: 'alex@fitzone.com' },
        social: { instagram: '@alexrivera_pt', facebook: 'alex.rivera.trainer', twitter: '@alexfitcoach' },
        achievements: ['10 Years Excellence', 'Master Trainer', '1500+ Clients Trained']
      },
      {
        id: 5,
        name: 'Maria Garcia',
        title: 'Dance Fitness & Group Classes',
        specialty: 'Dance',
        experience: '7 years',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face',
        bio: 'Professional dancer and choreographer bringing energy and fun to fitness through dance.',
        certifications: ['Zumba Instructor', 'Dance Fitness Specialist', 'Group Fitness Leader'],
        specialties: ['Zumba', 'Latin Dance', 'Dance Cardio'],
        availability: ['Tue-Thu-Sat: 4PM-9PM', 'Sun: 10AM-3PM'],
        contact: { phone: '+91-9876543214', email: 'maria@fitzone.com' },
        social: { instagram: '@mariadancefit', facebook: 'maria.garcia.dance', twitter: '@mariadancefitness' },
        achievements: ['Dance Champion', 'Choreographer', '800+ Dance Students']
      },
      {
        id: 6,
        name: 'David Kim',
        title: 'Strength & Powerlifting Coach',
        specialty: 'Strength Training',
        experience: '9 years',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&h=300&fit=crop&crop=face',
        bio: 'Powerlifting competitor and strength coach focused on building raw power and muscle mass.',
        certifications: ['USAPL Coach', 'Starting Strength Coach', 'Sports Nutrition'],
        specialties: ['Powerlifting', 'Strength Building', 'Olympic Lifting'],
        availability: ['Mon-Wed-Fri: 5AM-1PM', 'Tue-Thu: 3PM-8PM'],
        contact: { phone: '+91-9876543215', email: 'david@fitzone.com' },
        social: { instagram: '@davidstrength', facebook: 'david.kim.powerlifting', twitter: '@davidliftcoach' },
        achievements: ['Powerlifting Champion', 'Record Holder', 'Elite Level Coach']
      },
      {
        id: 7,
        name: 'Lisa Thompson',
        title: 'Nutrition & Wellness Coach',
        specialty: 'Nutrition',
        experience: '6 years',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face',
        bio: 'Registered dietitian specializing in sports nutrition and healthy lifestyle transformation.',
        certifications: ['Registered Dietitian', 'Sports Nutritionist', 'Wellness Coach'],
        specialties: ['Meal Planning', 'Sports Nutrition', 'Weight Management'],
        availability: ['Mon-Fri: 9AM-5PM', 'Sat: 10AM-2PM'],
        contact: { phone: '+91-9876543216', email: 'lisa@fitzone.com' },
        social: { instagram: '@lisanutrition', facebook: 'lisa.thompson.nutrition', twitter: '@lisawellnesscoach' },
        achievements: ['Nutrition Expert', 'Published Author', '400+ Meal Plans Created']
      },
      {
        id: 8,
        name: 'James Wilson',
        title: 'Senior Fitness Trainer',
        specialty: 'Personal Training',
        experience: '12 years',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
        bio: 'Veteran fitness trainer with over a decade of experience in body transformation and fitness coaching.',
        certifications: ['ACE-CPT', 'FMS Certified', 'Precision Nutrition Coach'],
        specialties: ['Body Transformation', 'Functional Training', 'Injury Prevention'],
        availability: ['Tue-Thu-Sat: 6AM-3PM', 'Mon-Wed: 2PM-7PM'],
        contact: { phone: '+91-9876543217', email: 'james@fitzone.com' },
        social: { instagram: '@jamesfitpro', facebook: 'james.wilson.trainer', twitter: '@jamesfitnessguru' },
        achievements: ['12 Years Excellence', 'Body Transformation Expert', '2000+ Success Stories']
      }
    ];
  
    const getSpecialtyIcon = (specialty) => {
      switch (specialty) {
        case 'Strength Training': return <FaDumbbell className="w-5 h-5" />;
        case 'Cardio': return <FaHeart className="w-5 h-5" />;
        case 'Yoga': return <FaStar className="w-5 h-5" />;
        case 'HIIT': return <FaBolt className="w-5 h-5" />;
        case 'Personal Training': return <FaUsers className="w-5 h-5" />;
        case 'Nutrition': return <FaGraduationCap className="w-5 h-5" />;
        default: return <FaDumbbell className="w-5 h-5" />;
      }
    };
  
    const getSpecialtyColor = (specialty) => {
      switch (specialty) {
        case 'Strength Training': return 'bg-red-100 text-red-800 border-red-200';
        case 'Cardio': return 'bg-pink-100 text-pink-800 border-pink-200';
        case 'Yoga': return 'bg-purple-100 text-purple-800 border-purple-200';
        case 'HIIT': return 'bg-orange-100 text-orange-800 border-orange-200';
        case 'Personal Training': return 'bg-blue-100 text-blue-800 border-blue-200';
        case 'Nutrition': return 'bg-green-100 text-green-800 border-green-200';
        default: return 'bg-gray-100 text-gray-800 border-gray-200';
      }
    };
  
    const filteredTrainers = trainersData.filter(trainer => 
      selectedSpecialty === 'All' || trainer.specialty === selectedSpecialty
    );
  

  return (
    <>
    <ImageSwiper slides={slides} />
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 py-12">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
                <FaUsers className="w-10 h-10 text-blue-600" />
                Meet Our Expert Trainers
              </h1>
              <p className="text-gray-600 text-lg">Professional fitness coaches dedicated to your success</p>
            </div>
    
            {/* Specialty Filter */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <FaFilter className="w-5 h-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-800">Filter by Specialty</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {specialties.map((specialty) => (
                  <button
                    key={specialty}
                    onClick={() => setSelectedSpecialty(specialty)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                      selectedSpecialty === specialty
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {specialty !== 'All' && getSpecialtyIcon(specialty)}
                    {specialty}
                  </button>
                ))}
              </div>
            </div>
    
            {/* Trainers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredTrainers.map((trainer) => (
                <div key={trainer.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  {/* Trainer Image */}
                  <div className="relative">
                    <img 
                      src={trainer.image} 
                      alt={trainer.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${getSpecialtyColor(trainer.specialty)}`}>
                        {getSpecialtyIcon(trainer.specialty)}
                        {trainer.specialty}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <div className="flex items-center gap-1 bg-white bg-opacity-90 px-2 py-1 rounded-full">
                        <FaStar className="w-3 h-3 text-yellow-500" />
                        <span className="text-sm font-bold text-gray-800">{trainer.rating}</span>
                      </div>
                    </div>
                  </div>
    
                  {/* Trainer Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{trainer.name}</h3>
                    <p className="text-blue-600 font-medium mb-2">{trainer.title}</p>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{trainer.bio}</p>
    
                    {/* Experience */}
                    <div className="flex items-center gap-2 mb-3">
                      <FaCalendarAlt className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700">{trainer.experience} Experience</span>
                    </div>
    
                    {/* Certifications */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <FaCertificate className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">Certifications</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {trainer.certifications.slice(0, 2).map((cert, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                            {cert}
                          </span>
                        ))}
                        {trainer.certifications.length > 2 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                            +{trainer.certifications.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>
    
                    {/* Specialties */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <FaMedal className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">Specialties</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {trainer.specialties.map((spec, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
    
                    {/* Availability */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <FaMapMarkerAlt className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">Availability</span>
                      </div>
                      <div className="text-xs text-gray-600 space-y-1">
                        {trainer.availability.map((time, index) => (
                          <div key={index}>{time}</div>
                        ))}
                      </div>
                    </div>
    
                    {/* Contact */}
                    <div className="flex gap-2 mb-4">
                      <a href={`tel:${trainer.contact.phone}`} className="flex-1 bg-green-100 hover:bg-green-200 text-green-700 text-center py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1">
                        <FaPhone className="w-3 h-3" />
                        Call
                      </a>
                      <a href={`mailto:${trainer.contact.email}`} className="flex-1 bg-blue-100 hover:bg-blue-200 text-blue-700 text-center py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1">
                        <FaEnvelope className="w-3 h-3" />
                        Email
                      </a>
                    </div>
    
                    {/* Social Media */}
                    <div className="flex justify-center gap-3 mb-4">
                      <a href="#" className="p-2 bg-pink-100 hover:bg-pink-200 text-pink-600 rounded-full transition-colors">
                        <FaInstagram className="w-4 h-4" />
                      </a>
                      <a href="#" className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-full transition-colors">
                        <FaFacebook className="w-4 h-4" />
                      </a>
                      <a href="#" className="p-2 bg-cyan-100 hover:bg-cyan-200 text-cyan-600 rounded-full transition-colors">
                        <FaTwitter className="w-4 h-4" />
                      </a>
                    </div>
    
                    {/* Book Session Button */}
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors shadow-md hover:shadow-lg">
                      Book Session
                    </button>
    
                    {/* Achievements */}
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="text-xs text-gray-500 space-y-1">
                        {trainer.achievements.slice(0, 2).map((achievement, index) => (
                          <div key={index} className="flex items-center gap-1">
                            <FaMedal className="w-3 h-3 text-yellow-500" />
                            {achievement}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
    
            {/* Empty State */}
            {filteredTrainers.length === 0 && (
              <div className="text-center py-12">
                <FaUsers className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No trainers found</h3>
                <p className="text-gray-500">Try selecting a different specialty filter.</p>
              </div>
            )}
          </div>
        </div>

    </>
  )
};

export default Team ;
