import { queryClient } from '@/modules/shared/query/query-client';
import { updateCurrentUser } from './users.services';

export function useUpdateCurrentUser() {
  return {
    updateCurrentUser: async ({ name, email }: { name: string; email: string }) => {
      await updateCurrentUser({ name, email });

      await queryClient.invalidateQueries({
        queryKey: ['users'],
        refetchType: 'all',
      });
    },
  };
}
