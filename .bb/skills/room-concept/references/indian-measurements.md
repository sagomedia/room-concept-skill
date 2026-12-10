# Measurements for Indian projects

Accept the client's preferred units. Indian residential plans can show room dimensions in feet and inches or millimeters, and property records can report areas in square feet or square meters. Read the drawing legend and confirm which edges each value measures before modeling. [Example unit plan filed with Haryana RERA](https://haryanarera.gov.in/project/view_uploaded_Document_open/55e7c06ba7NTM0Mjc%3D#page=14)

## Read back the dimensions

| Client input | Interpretation or next question |
|---|---|
| `10'6" × 12'0"`, or “ten feet six inches by twelve feet” | Read back 10 ft 6 in × 12 ft. Confirm which side is which when it affects the layout. |
| `10.6`, `10.6 ft`, or `10-6` on an unkeyed sketch | If the notation could be shorthand, ask “Did you mean 10 ft 6 in, or 10.6 decimal feet?” In a document explicitly using decimal feet, 10.6 ft means 10 ft 7.2 in. |
| `3600 × 3300` or “12 by 10” | Use the drawing's stated units. If the units are unclear, ask what they are. Check whether these are clear inside dimensions, outside dimensions, or wall center-to-center dimensions. |
| `30 ft × 40 ft plot` | Record the side along the road and the depth. Confirm the shape and boundary lengths from the plot plan when placement depends on them. Keep plot dimensions separate from house or room dimensions. |
| `1200 sq ft flat` or `110 m² house` | Ask what the area covers. Record the source's label, such as RERA carpet, built-up, saleable or super built-up, plot area, or a sum of modeled room areas. Ask for the outline and wall lengths to determine the geometry. |

Preserve the client's exact words and units beside the converted value in the brief. Convert confirmed lengths to millimeters for the planner. Keep the conversion precision through calculations. Round display labels to match the source precision and show the client's preferred units in the PDF. A conversion preserves the input's uncertainty. An estimated length stays estimated.

## Convert length and area separately

| Unit | Exact conversion unless marked approximate |
|---|---:|
| 1 in | 25.4 mm |
| 1 ft | 12 in = 304.8 mm |
| 1 cm | 10 mm |
| 1 m | 1000 mm |
| 1 ft² | 0.09290304 m² |
| 1 m² | ≈ 10.764 ft² |
| 1 yd² | 9 ft² |

For feet and inches, multiply total inches by 25.4. For example, `10'6"` is 126 in or 3200.4 mm. A rectangular clear room measuring `10'6" × 12'0"` is 126 ft², about 11.71 m². Use the floor polygon for an irregular room. [NIST exact length and area factors](https://www.nist.gov/document/00-20-h133-apdxefinal-17pdf#page=11)

## Check property terms

- **RERA carpet area.** Section 2(k) includes internal partition walls in the apartment's carpet area. It excludes external walls, service shafts, exclusive balconies and verandahs, and exclusive open terraces. Keep the documented RERA figure separate from the planner's sum of clear room areas. For built-up and saleable or super built-up figures, ask for the document's definition and area breakdown. [India Code, RERA Act, section 2(k)](https://www.indiacode.nic.in/bitstream/123456789/2158/4/A2016-16.pdf)
- **Gaj or gaz.** For a reported plot area, ask whether the speaker means square yards. Convert using 9 ft² per yd² once confirmed. For example, a confirmed 100 yd² is 900 ft².
- **Regional land units.** For terms such as bigha, katha, kanal, marla, gunta, cent, or ground, record the state, district, and unit on the property document. Verify the local definition with the document or the relevant land authority before using it. Chennai Corporation uses 2400 ft² per ground in its municipal land guidance. Where a cent is defined as one hundredth of an acre, it is 435.6 ft². [Government of India land-record unit guidance](https://docs.apisetu.gov.in/document-central/mdds/Annexure.html) · [Chennai Corporation land guidance](https://portal.chennaicorporation.gov.in/gcc/department/land-estate/)

If placing a home on a plot, ask for the plot outline, boundary lengths, and which edge faces the road. A confirmed area in any unit still leaves the boundary shape open.
