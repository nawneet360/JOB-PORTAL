import { companies, jobs } from '@/data/mockData';
import { Building2, MapPin, Users, Briefcase } from 'lucide-react';

export default function CompaniesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Top Companies
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover amazing companies and explore career opportunities with industry leaders.
          </p>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => {
            const companyJobs = jobs.filter(job => job.company === company.name);
            
            return (
              <div key={company.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <Building2 className="h-6 w-6 text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {company.name}
                    </h3>
                    <p className="text-sm text-gray-600">{company.industry}</p>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {company.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {company.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {company.size} employees
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    {companyJobs.length} open positions
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors">
                    View Jobs
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors">
                    Follow
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Industry Categories */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Browse by Industry
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Technology', 'Healthcare', 'Finance', 'Design', 'Marketing', 'Education', 'Retail', 'Manufacturing'].map((industry) => (
              <div key={industry} className="bg-white rounded-lg border border-gray-200 p-4 text-center hover:bg-gray-50 cursor-pointer transition-colors">
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Building2 className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900">{industry}</h3>
                <p className="text-sm text-gray-600 mt-1">50+ companies</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
