import SectionTitle from '../common/SectionTitle'
import TeamCard from '../common/TeamCard'
import { team } from '../../utils/constants'

const TeamSection = () => {
  return (
    <div className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Our Team"
          subtitle="Meet the talented artists and photographers behind the lens, dedicated to capturing your story"
          align="center"
        />
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {team.map((member, index) => (
            <TeamCard
              key={index}
              name={member.name}
              role={member.role}
              image={member.image}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default TeamSection
