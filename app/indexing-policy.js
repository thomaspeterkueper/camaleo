export function isIndexingAllowed(legalReviewed, explicitFlag, environment) {
  return legalReviewed === true && explicitFlag === 'true' && environment === 'production';
}
