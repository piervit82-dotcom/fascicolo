#!/bin/bash
# Configurazione una tantum: permette alla pubblicazione automatica di GitHub di mandare gli avvisi.
P=essereinregola; N=754454381840; SA=avvisi-scadenze@$P.iam.gserviceaccount.com
R=piervit82-dotcom/fascicolo
gcloud config set project $P -q
gcloud services enable iamcredentials.googleapis.com sts.googleapis.com iam.googleapis.com fcm.googleapis.com firestore.googleapis.com
gcloud iam workload-identity-pools create github --location=global --display-name=GitHub -q
gcloud iam workload-identity-pools providers create-oidc fascicolo --location=global --workload-identity-pool=github --display-name=fascicolo \
  --issuer-uri=https://token.actions.githubusercontent.com \
  --attribute-mapping=google.subject=assertion.sub,attribute.repository=assertion.repository \
  --attribute-condition="assertion.repository=='$R'" -q
gcloud iam service-accounts create avvisi-scadenze --display-name="Avvisi scadenze" -q
sleep 15
gcloud projects add-iam-policy-binding $P --member=serviceAccount:$SA --role=roles/datastore.user --condition=None --format=none -q
gcloud projects add-iam-policy-binding $P --member=serviceAccount:$SA --role=roles/firebasecloudmessaging.admin --condition=None --format=none -q
gcloud iam service-accounts add-iam-policy-binding $SA --role=roles/iam.workloadIdentityUser \
  --member=principalSet://iam.googleapis.com/projects/$N/locations/global/workloadIdentityPools/github/attribute.repository/$R --format=none -q
echo "===FINE==="
gcloud iam workload-identity-pools providers describe fascicolo --location=global --workload-identity-pool=github --format='value(name,state)'
gcloud projects get-iam-policy $P --flatten=bindings --filter=bindings.members:$SA --format='value(bindings.role)'
gcloud iam service-accounts get-iam-policy $SA --format='value(bindings.role)'
