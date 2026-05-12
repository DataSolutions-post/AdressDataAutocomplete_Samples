/**
 * Address definition, used for type hinting. All fields are optional, as the API may return partial results.
 */
export interface Address {
  postCode?: number;
  cityName?: string;
  subCityName?: string;
  streetName?: string;
  houseNumber?: string;
  filterId?: number;
  pac?: number;
  score?: number;
}
