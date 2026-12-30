import {forwardAPI} from '../../server/pages.mjs';

export function onRequest({request,env}) {
  return forwardAPI(request,env);
}
