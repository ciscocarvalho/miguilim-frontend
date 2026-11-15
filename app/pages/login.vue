<script setup lang="ts">
import { getAppContext } from '~/services/app-context';
import { login } from '~~/shared/services/dspace-api/authn';

const appContext = await getAppContext();
const [DefineAuthFailAlert, ReuseAuthFailAlert] = createReusableTemplate();
const [DefineLoginForm, ReuseLoginForm] = createReusableTemplate();
const localePath = useLocalePath();
const { t } = useI18n();
let authFailed = ref(false);

if (appContext.currentUser !== undefined) {
  await navigateTo(localePath('/mydspace'), { replace: true });
}

async function handleLogin(event: SubmitEvent) {
  const form = event.currentTarget;

  if (!(form instanceof HTMLFormElement)) {
    return;
  }

  const formData = new FormData(form);
  const email = formData.get('email');
  const password = formData.get('password');

  if (typeof email !== 'string' || typeof password !== 'string') {
    authFailed.value = true;
    return;
  }

  authFailed.value = false;

  try {
    await login({ event: null, user: email, password });
  } catch (error) {
    const statusCode =
      typeof error === 'object' && error !== null && 'statusCode' in error
        ? error.statusCode
        : undefined;

    if (statusCode === 400 || statusCode === 401) {
      authFailed.value = true;
      return;
    }

    throw error;
  }

  window.location.replace(localePath('/mydspace'));
}
</script>

<template>
  <DefineAuthFailAlert>
    <p
      role="alert"
      class="mb-5 rounded border border-[#f5e79e] bg-[#f5e79e] bg-[linear-gradient(to_bottom,#fcf8e3_0,#f8efc0_100%)] bg-repeat-x p-[15px] text-[#c09853]"
    >
      <strong>
        {{t('invalid_email_or_password')}}

        <TextLink :href="localePath('/forgot-password')" class="font-bold">
          {{t('forgot_password')}}
        </TextLink>
      </strong>
    </p>
  </DefineAuthFailAlert>

  <DefineLoginForm>
    <form
      method="POST"
      @submit.prevent="handleLogin"
      class="items-between flex w-full flex-col items-start justify-between gap-5"
    >
      <label class="flex w-full flex-col">
        <span class="font-semibold">
          {{t('email_address')}}
        </span>

        <InputText class="p-2" type="email" name="email" autocomplete="username" required />
      </label>
      <label class="flex w-full flex-col">
        <span class="font-semibold">
          {{t('password')}}
        </span>

        <InputText
          class="p-2"
          type="password"
          name="password"
          autocomplete="current-password"
          required
        />
      </label>

      <Button variant="ghost" size="sm">
        {{t('login')}}
      </Button>

      <TextLink :href="localePath('/forgot-password')">
        {{t('forgot_password')}}
      </TextLink>
    </form>
  </DefineLoginForm>

  <ReuseAuthFailAlert v-if="authFailed" />

  <div class="overflow-clip rounded-lg border border-[#dcdcdc]">
    <div class="bg-[#04132A] px-[15px] py-2.5 text-white">
      <h1>
        {{t('login_to_miguilim')}}
      </h1>
    </div>

    <div class="mx-auto flex h-full max-w-150 flex-col items-start justify-center gap-5 p-5">
      <TextLink :href="localePath('/register')">
      {{t('new_user_register')}}
      </TextLink>

      <p class="text-[#333]">
        {{t('login_registration_instructions')}}
      </p>

      <ReuseLoginForm />
    </div>
  </div>
</template>
