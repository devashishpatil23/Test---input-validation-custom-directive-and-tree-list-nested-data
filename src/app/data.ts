export const companyData = {
  organization: {
    name: 'Tech Solutions Inc.',
    CEO: {
      name: 'Alice Johnson',
      title: 'Chief Executive Officer',
      reports: [
        {
          name: 'Robert Smith',
          title: 'Chief Technology Officer',
          reports: [
            {
              name: 'Emily Davis',
              title: 'Engineering Manager',
              reports: [
                { name: 'John Carter', title: 'Senior Software Engineer' },
                { name: 'Sophia Lee', title: 'Software Engineer' },
              ],
            },
            {
              name: 'Michael Brown',
              title: 'QA Manager',
              reports: [{ name: 'David Wilson', title: 'QA Engineer' }],
            },
          ],
        },
        {
          name: 'Laura White',
          title: 'Chief Financial Officer',
          reports: [{ name: 'James Taylor', title: 'Finance Manager' }],
        },
      ],
    },
  },
};
