import { Baby, Bone, BrainCircuit, HeartHandshake } from "lucide-react"

function OurDepartment() {
  const departmentData = [
    {
      id: 1,
      name: 'Cardiology',
      description: 'Heart-related treatments and care.',
      color: 'bg-blue-200/40',
      icon:<HeartHandshake/>
    //   image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      name: 'Neurology',
      description: 'Brain and nervous system treatments.',
      color: 'bg-green-200/40',
      icon:<BrainCircuit/>

    //   image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      name: 'Orthopedics',
      description: 'Bone and joint care.',
      color: 'bg-purple-200/40',
      icon:<Bone/>

    //   image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      name: 'Pediatrics',
      description: 'Healthcare for children.',
      color: 'bg-pink-200/40',
      icon:<Baby/>
    //   image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80'
    },
  ]

  return (
    <section className="bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-start text-3xl font-bold">Our Departments</h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          {departmentData.map((department) => (
            <div key={department.id} className={`overflow-hidden rounded-lg ${department.color} shadow-md cursor-pointer hover:scale-105 transition-transform duration-300`}>
              <div className="p-4">
                <div className="mb-4 flex items-center gap-1">

                {department.icon}
                <h3 className="mb-2 text-xl font-semibold">{department.name}</h3>
                </div>

                <p className="text-gray-600 text-sm">{department.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OurDepartment
