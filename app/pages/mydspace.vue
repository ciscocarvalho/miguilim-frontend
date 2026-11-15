<script setup lang="ts">
import { getAppContext } from '~/services/app-context';

const appContext = await getAppContext();
const localePath = useLocalePath();

if (appContext.currentUser === undefined) {
  await navigateTo(localePath('/login'), { replace: true });
}
</script>
