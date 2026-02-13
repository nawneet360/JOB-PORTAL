import Link from 'next/link';
import { MapPin, Clock, DollarSign, Building2, Star } from 'lucide-react';
import { Job } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import clsx from 'clsx';

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  const postedAgo = formatDistanceToNow(new Date(job.postedDate), { addSuffix: true });

  const formatSalary = () => {
    return `$${(job.salary.min / 1000).toFixed(0)}k - $${(job.salary.max / 1000).toFixed(0)}k`;
  };

  const getJobTypeColor = (type: string) => {
    const colors = {
      'full-time': 'bg-green-100 text-green-800',
      'part-time': 'bg-blue-100 text-blue-800',
      'contract': 'bg-purple-100 text-purple-800',
      'internship': 'bg-orange-100 text-orange-800',
      'remote': 'bg-indigo-100 text-indigo-800',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-start gap-4">
            {/* Company Logo */}
            <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
              <Building2 className="h-6 w-6 text-gray-600" />
            </div>

            <div className="flex-1 min-w-0">
              {/* Job Title and Featured Badge */}
              <div className="flex items-center gap-2 mb-1">
                <Link 
                  href={`/jobs/${job.id}`}
                  className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                >
                  {job.title}
                </Link>
                {job.featured && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    <Star className="h-3 w-3" />
                    Featured
                  </span>
                )}
              </div>

              {/* Company Name */}
              <p className="text-gray-600 font-medium mb-2">{job.company}</p>

              {/* Job Details */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  {formatSalary()}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {postedAgo}
                </div>
              </div>

              {/* Job Type and Remote Badge */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className={clsx(
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize',
                    getJobTypeColor(job.type)
                  )}
                >
                  {job.type.replace('-', ' ')}
                </span>
                {job.remote && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Remote
                  </span>
                )}
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 capitalize">
                  {job.experienceLevel}
                </span>
              </div>

              {/* Job Description Preview */}
              <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                {job.description}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2 ml-4">
          <Link
            href={`/jobs/${job.id}`}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors text-center"
          >
            View Details
          </Link>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors">
            Save Job
          </button>
        </div>
      </div>
    </div>
  );
}
