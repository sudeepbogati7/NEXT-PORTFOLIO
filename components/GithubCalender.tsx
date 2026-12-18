import React, { useCallback, useEffect, useState } from 'react';
import ActivityCalendar from 'react-activity-calendar';

const API_URL = 'https://github-contributions-api.jogruber.de/v4/';

interface Activity {
  date: string;
  count: number;
  level: number;
}

interface ApiResponse {
  total: { [year: string]: number };
  contributions: Array<Activity>;
}

export interface Props {
  username: string;
  year?: number | 'last';
}

const GitHubCalendar: React.FC<Props> = ({ username, year = 'last' }) => {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(() => {
    setLoading(true);
    setError(null);
    fetch(`${API_URL}${username}?y=${year}`)
      .then(async (response) => {
        if (!response.ok) throw new Error('Failed to fetch data');
        const json = await response.json();
        setData(json);
      })
      .catch(() => setError('Could not load GitHub data'))
      .finally(() => setLoading(false));
  }, [username, year]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (error) {
    return <div className="text-red-500 text-sm">{error}</div>;
  }

  if (loading || !data) {
    return (
      <div className="animate-pulse flex gap-1 items-end h-32 w-full">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="w-3 bg-gray-200 rounded-sm"
            style={{ height: `${30 + Math.round(Math.abs(Math.sin(i * 1.7)) * 70)}%` }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden">
      <ActivityCalendar
        data={data.contributions}
        theme={{
          light: ['#f0fdf4', '#bbf7d0', '#86efac', '#4ade80', '#16a34a'],
          dark: ['#f0fdf4', '#bbf7d0', '#86efac', '#4ade80', '#16a34a'],
        }}
        labels={{
          totalCount: `{{count}} contributions in the last year`,
        }}
        blockSize={12}
        blockMargin={4}
        fontSize={12}
      />
    </div>
  );
};

export default GitHubCalendar;