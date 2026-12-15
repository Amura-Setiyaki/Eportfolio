// Edit a project here. Each id also forms the permanent link #project/id.
// Keep image files under assets/ and give each figure a label, alt text and caption.
const projects = [
  {
    id: "aceh",
    category: "Coursework",
    title: "Mapping floods in Aceh",
    date: "December 2026",
    context: "Advanced Remote Sensing · University of Salzburg",
    cover: "aceh.jpg",
    alt: "Satellite view of the Aceh coast with sediment flowing into the sea",
    tags: ["Sentinel-1","SNAP","QGIS"],
    summary: "I compared two Sentinel-1 images taken 24 days apart to map possible flooding along the rivers of Aceh Tamiang, Indonesia.",
    method: "I calibrated and aligned two Sentinel-1 scenes from 4 and 28 November 2025. I divided the later radar signal by the earlier one and flagged pixels with a ratio below 0.4. I checked the pattern in both radar polarisations, VV and VH, and compared it with a Sentinel-2 image from 1 December.",
    outcome: "The largest cluster of possible flooding lies near the river channels in the north-central part of the study area. Smaller patches follow the river south. Both radar polarisations show this pattern.",
    images: [
      {"label":"Flood masks","file":"mask.jpg","alt":"Two radar change maps with blue candidate flood pixels concentrated along rivers in the north-central area.","caption":"Blue marks possible inundation on 28 November. The left map uses VH and the right uses VV. Both compare the same two dates."},
      {"label":"VV radar","file":"vv.jpg","alt":"On the right, dark patches appear near the river in the later VV radar image.","caption":"VV backscatter on 4 November (left) and 28 November (right). Several patches near the coast darken in the second image."},
      {"label":"VH radar","file":"vh.jpg","alt":"Two VH radar images of Aceh Tamiang taken before and during the November floods.","caption":"VH backscatter on 4 November (left) and 28 November (right). This second polarisation provides a way to check the pattern seen in VV."},
      {"label":"Optical image","file":"aceh.jpg","alt":"Clouds partly obscure the Aceh coast and pale sediment plumes on 1 December 2025.","caption":"Sentinel-2 true colour, 1 December 2025. Cloud cover and the three-day gap limit the comparison with the radar result."}
    ],
    reflection: "The blue pixels looked convincing until I asked what I could say about a single building. Two radar images tell me little about water depth or how long water remained. I would test several thresholds and compare the results with independent flood observations before estimating exposure.",
    next: "I want to use the spatial queries I practised in Salzburg to identify buildings near the mapped water and prioritise field checks.",
    sources: [
      ["Setiyaki Aruma Nandi (2026). Radar Remote Sensing for Flood Effect Analysis on the Sumatra Floods in November 2025. Selected figures 1 and 33–35. University of Salzburg."],
      ["Contains modified Copernicus Sentinel data (2025). Sentinel-1 and Sentinel-2, Copernicus Data Space Ecosystem.","https://dataspace.copernicus.eu/"],
      ["Z. Dabiri (2026). Sentinel-1 flood mapping tutorial for Valencia. University of Salzburg, course material."]
    ],
    related: "salzburg"
  },

  {
    id: "java",
    category: "Research",
    title: "Downscaling drought in East Java",
    date: "2025–2026",
    context: "Undergraduate research · University of Brawijaya",
    cover: "terraces.webp",
    alt: "Illustration of terraced farmland in the dry season",
    tags: ["Python","Random Forest","MODIS"],
    summary: "I used satellite observations to estimate drought at 1 km across East Java, starting from a 5 km climate grid.",
    method: "I combined CHIRPS rainfall and ERA5-Land evaporation estimates to calculate a six-month drought index (SPEI-6) for 2014–2024. I used MODIS measurements of vegetation and moisture, together with the time of year, to estimate the index at a finer scale. I compared four models on the same 80/20 split of pixels. Part of this work took place at Universiti Putra Malaysia.",
    outcome: "Random Forest had the highest test R² at 0.841, just 0.002 ahead of XGBoost. The gap between training and test scores was much smaller for XGBoost. That makes both models worth testing on an unseen year.",
    reflection: "Two nearby pixels can share the same rainfall estimate. Even a high test score can leave an important question open. Can the model pick out differences between fields inside a single rainfall cell?",
    next: "I would hold out entire years and compare the predictions with weather station observations, checking severe drought months separately.",
    sources: [
      ["Nandi, S. A., Muhadi, N. ’A., & Al Riza, D. F. (2026). East Java SPEI-6 downscaling study. Unpublished research, Table 3. University of Brawijaya and Universiti Putra Malaysia."],
      ["Climate Hazards Center, CHIRPS precipitation","https://www.chc.ucsb.edu/data/chirps"],
      ["Copernicus Climate Change Service, ERA5-Land","https://doi.org/10.24381/cds.e2161bac"],
      ["NASA, Moderate Resolution Imaging Spectroradiometer (MODIS)","https://modis.gsfc.nasa.gov/"]
    ],
    related: "indramayu",
    chart: {
      "title": "How closely did each model match SPEI-6?",
      "unit": "R²",
      "rows": [
        [
          "Linear regression",
          0.698,
          0.701
        ],
        [
          "Random Forest",
          0.927,
          0.841
        ],
        [
          "XGBoost",
          0.843,
          0.839
        ],
        [
          "Ensemble",
          0.815,
          0.8
        ]
      ],
      "note": "I plotted the values from Table 3 of our working manuscript. Scores measure agreement with the reference index at the training scale. The 1 km maps still need independent validation."
    }
  },

  {
    id: "salzburg",
    category: "Coursework",
    title: "Building distances in Salzburg",
    date: "December 2026",
    context: "Spatio-Temporal Data Analytics · University of Salzburg",
    cover: "salzburg-14.webp",
    alt: "Stylised building footprints around central Salzburg",
    tags: ["PostGIS","SQL","QGIS"],
    summary: "I used a bell tower in Salzburg as a reference point to explore how distance changes which buildings a query selects.",
    method: "I connected a PostGIS table to QGIS, selected schools and churches by attribute, then calculated straight-line distances between building geometries and the Glockenturm. I worked in a projected coordinate system so distances were in metres.",
    outcome: "The exercise dataset contained 795 buildings less than 1 km from the tower, including the tower itself. Their average footprint was 298.70 m². The pink map shows a narrower 500 m selection.",
    images: [
      {"label":"Distance map","file":"salzburg-14.webp","alt":"Purple building footprints near the bell tower change through blue and green to yellow with distance.","caption":"The colour scale runs from purple near the Glockenturm to yellow farther away. The pattern helped me check that the query used the right landmark."},
      {"label":"Within 500 m","file":"salzburg-16.webp","alt":"A pink group of building footprints near the tower, surrounded by grey buildings outside the selection.","caption":"Pink footprints lie less than 500 m from the tower. The 1 km count above uses a separate query."}
    ],
    reflection: "Mapping the results made me reconsider what “near” means. A building may be close across a river while the nearest bridge is much farther away. Straight-line distance makes sense for this exercise, but a walking-access study would need a street network.",
    next: "I would compare the straight-line selection with a walking-distance search and inspect the buildings that change groups.",
    sources: [
      ["Setiyaki Aruma Nandi (2026). SQL-I, Exercise 6. University of Salzburg. Map excerpts from figures 14 and 16, based on the salzburg_building course dataset."],
      ["PostGIS documentation, ST_Distance","https://postgis.net/docs/ST_Distance.html"],
      ["PostGIS documentation, ST_Area","https://postgis.net/docs/ST_Area.html"]
    ],
    related: "aceh"
  },

  {
    id: "segmentation",
    category: "Coursework",
    title: "Tracing fields and shorelines",
    date: "November 2026",
    context: "Advanced Remote Sensing · University of Salzburg",
    cover: "lake-mean-shift.png",
    alt: "A lake surrounded by fields and settlements after mean shift segmentation",
    tags: ["eCognition","ArcGIS Pro","Segmentation"],
    summary: "I compared two ways to divide a satellite image into objects. The method that traced individual fields best also drew lines across open water.",
    images: [
      {"label":"Original image","file":"lake-input.jpg","alt":"A dark lake with islands, a shallow margin and a patchwork of fields and settlements.","caption":"The same scene served as input for both methods. Look at the fields beside the villages, then compare the centre of the lake."},
      {"label":"eCognition","file":"lake-ecognition.jpg","alt":"Blue polygon outlines trace the shoreline, islands and clusters of neighbouring fields.","caption":"Multiresolution segmentation in eCognition. The blue outlines separate the islands and water zones, but some neighbouring fields share one polygon."},
      {"label":"Mean shift","file":"lake-mean-shift.png","alt":"Distinct green field segments around a lake with abrupt horizontal breaks in the water.","caption":"Segment Mean Shift in ArcGIS Pro. Individual parcels stand out, while horizontal artefacts divide the lake into three parts."}
    ],
    method: "I aimed for small segments that I could merge later. In eCognition I set the scale to 500, shape to 0.2 and compactness to 0.5. In ArcGIS Pro I set spectral detail to 18.5, spatial detail to 15 and the minimum segment size to 20 pixels.",
    outcome: "Mean shift separated villages from meadows and outlined individual agricultural parcels more clearly. In eCognition, some fields merged near scattered buildings, but the lake’s islands and the boundary between shallow and deeper water were easier to follow.",
    reflection: "The horizontal lines across the lake changed how I judged the result. A boundary can look precise even when I cannot find anything in the source image to explain it.",
    next: "I would trace a reference sample of fields, islands and shoreline, then score each type of boundary separately. This first comparison was visual.",
    sources: [
      ["Setiyaki Aruma Nandi (2026). Comparison Between eCognition Multiresolution Segmentation and ArcGIS Pro Mean Shift. Advanced Remote Sensing, Assignment 1, Figures 1 and 2. University of Salzburg. Source image from the course dataset."]
    ],
    related: "aceh"
  },

  {
    id: "spectragrow",
    category: "Research",
    title: "SpectraGrow crop recommendations",
    date: "2024",
    context: "PKM-KC team project · University of Brawijaya · Bronze medal, PIMNAS 37",
    cover: "fields.webp",
    alt: "Illustration of rice fields viewed from above",
    tags: ["Sentinel-2A","Python","Soil mapping"],
    summary: "Our team built a mobile app that lets a grower select a location on a map and see which crops match its estimated soil properties.",
    credit: "SpectraGrow team · University of Brawijaya",
    images: [
      {"label":"Nitrogen","file":"soil-nitrogen.jpg","alt":"Scatterplot of predicted versus measured soil nitrogen showing greater scatter at low values.","caption":"The nitrogen model reached R² = 0.87. The dashed line marks perfect agreement. Several low measurements sit well away from that line."},
      {"label":"Phosphorus","file":"soil-phosphorus.jpg","alt":"Predicted and measured soil phosphorus values follow a dashed diagonal line.","caption":"Phosphorus estimates followed the reference values more closely, with R² = 0.93."},
      {"label":"Soil pH","file":"soil-ph.jpg","alt":"Accuracy of 0.63 on the initial split and 0.37 in cross-validation, with mean absolute error increasing from 0.52 to 0.84.","caption":"For soil pH, accuracy dropped from 63% on the initial split to 37% in cross-validation. The mean absolute error also rose."}
    ],
    method: "We paired Sentinel-2A data with 2,200 soil records, including 90 primary observations and 2,110 secondary records. We trained models to estimate soil characteristics. The app used a selected location to retrieve those estimates and filter a database of crop requirements.",
    outcome: "Our report recorded 99% accuracy in the crop recommendation exercise. The reliability of the underlying estimates varied. Phosphorus tracked reference measurements closely, while pH classification dropped to 37% in cross-validation.",
    reflection: "A grower choosing a crop for acidic soil needs to know how much confidence to place in the pH estimate. I would show that uncertainty alongside each suggestion, even if the overall recommendation score looks strong.",
    next: "I would test the app on farms outside the development area and record how often a laboratory pH measurement changes the list of crops.",
    sources: [
      ["SpectraGrow team (2024). Crop recommendations from Sentinel-2A imagery and soil characteristics using machine learning. University of Brawijaya, PKM-KC team report in Indonesian, Table 4.2 and Appendix 4."]
    ],
    related: "indramayu"
  },

  {
    id: "london",
    category: "Coursework",
    title: "Exam scores across London",
    date: "December 2026",
    context: "Spatial Statistics · University of Salzburg",
    cover: "london-gcse.png",
    alt: "A map of mean GCSE scores by ward in London",
    tags: ["R","ggplot2","Spatial regression"],
    summary: "I mapped exam scores across London to see what school absence and household income could explain, and where the model still missed local patterns.",
    images: [
      {"label":"GCSE scores","file":"london-gcse.png","alt":"London wards coloured from yellow for lower average GCSE scores to purple for higher scores.","caption":"Each polygon shows a ward’s average GCSE capped point score in 2014. Some groups of neighbouring wards have similar scores."},
      {"label":"Absence","file":"london-absence.png","alt":"Scatterplot of wards with a downward slope between unauthorised absence and average GCSE points.","caption":"Each dot represents one ward. Higher unauthorised absence in 2013 was associated with lower average scores in 2014."},
      {"label":"Income","file":"london-income.png","alt":"A scatterplot with a positive fitted line relating median household income to GCSE scores.","caption":"Average GCSE scores tended to be higher in wards with higher median household incomes. The red line shows the fitted linear relationship."},
      {"label":"Residuals","file":"london-residuals.png","alt":"Map of residuals from a two-variable regression with purple clusters in the north and orange clusters in the east.","caption":"The difference between observed and fitted scores after accounting for absence and income. Purple marks scores above the model’s estimates and orange marks scores below them."}
    ],
    method: "I fitted two linear models for 626 London wards in R, first with unauthorised absence alone and then with median household income as a second predictor. I mapped the residuals and fitted a spatial lag model, linking each ward to its four nearest neighbours by centroid.",
    outcome: "Adding income raised the share of variation explained from 42.3% to 52.8%. Even then, neighbouring wards often had similar prediction errors. The spatial lag model estimated a positive neighbourhood coefficient of 0.339.",
    stats: [["0.423","Absence only · R²"],["0.528","With income · R²"],["0.339","Spatial lag · ρ"]],
    caption: "The first two values measure fit for the linear models. The third describes dependence between neighbouring wards in a separate spatial model.",
    reflection: "The residual map showed me where an average relationship breaks down. These are associations between wards. They cannot explain why an individual student received a particular score.",
    next: "I would compare the four-neighbour rule with shared boundaries and check the remaining residuals for spatial autocorrelation using Moran’s I.",
    sources: [
      ["Setiyaki Aruma Nandi (2026). London Wards. Spatial Statistics, Assignment 5, Figures 1, 2, 4 and 13. University of Salzburg. London ward statistics supplied for the course."]
    ],
    related: "salzburg"
  },

  {
    id: "indramayu",
    category: "Internships",
    title: "Mapping drought in Indramayu",
    date: "January–February 2025",
    context: "Remote sensing data analyst intern · BRIN, Indonesia",
    cover: "indramayu-nddi.jpg",
    alt: "The Normalized Difference Drought Index for rice fields in Indramayu",
    tags: ["Sentinel-2A","CHIRPS","Random Forest"],
    summary: "At Indonesia’s National Research and Innovation Agency, I tested whether satellite imagery could distinguish drier rice fields from wetter ones in West Java.",
    method: "I selected 1,333 samples across rice fields in 2024. I used CHIRPS rainfall to calculate the Standardized Precipitation Index (SPI) and grouped the values into four local classes. I trained a Random Forest classifier on Sentinel-2A indices using 80% of the samples and set aside the remaining 20% for validation.",
    outcome: "Grid search raised classification accuracy from 55% to 56%. The four classes cover a narrow SPI range from −0.88 to +0.26. Red areas belong to the driest group in this sample. The study could not establish severe drought at those locations.",
    stats: [["5 km","Rainfall grid"],["10 m","Optical pixels"],["56%","Validation accuracy"]],
    caption: "The model assigned the correct local SPI class to 56% of the validation samples. The input layers differ substantially in resolution.",
    reflection: "Resampling the rainfall layer made the grids line up, but it could not tell me how much rain fell on each plot. That distinction shaped how I evaluated my next drought project in East Java.",
    next: "I would include more growing seasons, leave entire areas out of training and compare predictions with local rainfall measurements.",
    sources: [
      ["Setiyaki Aruma Nandi (2025). Mapping drought in Indramayu rice fields with Random Forest. BRIN internship report in Indonesian, Figures 5.2 and 5.4 and Tables 5.2 and 5.5."],
      ["Climate Hazards Center, CHIRPS precipitation","https://www.chc.ucsb.edu/data/chirps"],
      ["Contains modified Copernicus Sentinel data (2024). Sentinel-2A, Copernicus Data Space Ecosystem.","https://dataspace.copernicus.eu/"]
    ],
    related: "java",
    images: [
      {"label":"Drought map","file":"indramayu.svg","alt":"Four local SPI classes in Indramayu with red concentrated in the southwest and green around the northern coast.","caption":"Figure 5.4 shows the model predictions for rice fields in Indramayu. I translated the legend into English. Red and green mark the drier and wetter ends of the local range."},
      {"label":"NDVI","file":"indramayu-ndvi.jpg","alt":"Map of Sentinel-2 vegetation greenness in shades of green and yellow.","caption":"The Normalized Difference Vegetation Index (NDVI) shows differences in greenness across the rice fields. Darker green indicates higher values."},
      {"label":"NDDI","file":"indramayu-nddi.jpg","alt":"Orange and brown drought index map with darker patches in the southwest.","caption":"The Normalized Difference Drought Index (NDDI) combines vegetation and moisture information. The darker patches in the southwest also stand out on the classification map."},
      {"label":"VCI","file":"indramayu-vci.jpg","alt":"Green map of vegetation condition with darker green areas in the southwest.","caption":"The Vegetation Condition Index (VCI) compares greenness with its observed range. Here the darker tones indicate higher values."}
    ]
  },

  {
    id: "tomatoes",
    category: "Research",
    title: "Measuring tomato ripeness with light",
    date: "July 2025 · online publication",
    context: "Co-authored study · University of Brawijaya",
    cover: "tomatoes.webp",
    alt: "Illustration of tomatoes at different stages of ripeness",
    tags: ["Spectroscopy","Machine learning"],
    summary: "Our team tested whether a portable spectrometer could estimate tomato quality without cutting into the fruit.",
    method: "We measured 90 tomatoes from Pujon, Indonesia, with 15 fruit at each of six ripeness stages. We averaged readings from three sides of each fruit at 18 wavelengths between 410 and 940 nm. We then used the same sensor data for two tasks, sorting fruit by ripeness and estimating its firmness and total soluble solids.",
    outcome: "The support vector machine and Naive Bayes both classified 94% of the test fruit correctly. The nearest-neighbour model scored 100% in training and 83% in testing. For firmness and soluble solids, the neural networks performed best when we used all 18 wavelengths.",
    stats: [["0.91","Firmness · test R²"],["0.88","Soluble solids · test R²"],["94%","Ripeness · test accuracy"]],
    caption: "Table 2 reports the neural networks’ test R² for two continuous measurements. Table 3 reports the proportion of fruit assigned to the correct ripeness stage.",
    reflection: "I learned to start with the decision a grower needs to make. Sorting fruit by stage and estimating its firmness require different targets, even when the light measurements are the same.",
    next: "I would test the models on new varieties and harvest dates to see how much their performance changes.",
    sources: [
      ["Pamungkas, A. F., Nugroho, W. A., Fadhlurrohman, R., Nandi, S. A., et al. (2026). Tomato ripeness prediction using low resolution portable spectrometer and machine learning. Spectrochimica Acta Part A, 344, 126739. Published online in 2025. Tables 2 and 3.","https://doi.org/10.1016/j.saa.2025.126739"]
    ],
    related: "eggs",
    chart: {
      "title": "Classifying six stages of ripeness",
      "unit": "Accuracy",
      "rows": [
        [
          "Support vector machine",
          96,
          94
        ],
        [
          "K-nearest neighbours",
          100,
          83
        ],
        [
          "Naive Bayes",
          93,
          94
        ]
      ],
      "note": "Training and test accuracy for the three classifiers. I plotted the percentages from Table 3 of Pamungkas et al. (2026)."
    }
  },

  {
    id: "eggs",
    category: "Research",
    title: "Detecting eggs with a phone camera",
    date: "June 2025",
    context: "Agricultural Machinery Design · BE1 team · University of Brawijaya",
    cover: "egg-android.jpg",
    alt: "An Android phone drawing detection boxes around eggs on a table",
    tags: ["YOLOv12","Kotlin","TensorFlow Lite"],
    summary: "Our Android prototype classified eggs as fresh or rotten. A false detection during a live test showed us what the validation scores had missed.",
    credit: "BE1 team · University of Brawijaya",
    images: [
      {"label":"Android app","file":"egg-android.jpg","alt":"An Android phone in a stand with bounding boxes around a group of eggs.","caption":"Our prototype displays detections directly on the phone’s live camera view. Figure 7 from our team report."},
      {"label":"Detections","file":"egg-predictions.jpg","alt":"A grid of greyscale egg images with coloured boxes and predicted classes.","caption":"A sample of model predictions on greyscale images. Each box shows a detected object and the label the model assigned to it."},
      {"label":"False positive","file":"egg-false-positive.jpg","alt":"A red circle highlights a detection box on an object below the eggs on the phone screen.","caption":"The object circled in red is a false positive. The model labelled it as a fresh egg during a live trial."}
    ],
    method: "We photographed eggs with a smartphone, labelled the images and generated variations of the original 107 photographs. We selected 281 images for the experiment, trained a YOLOv12 detector and integrated it into a Kotlin Android app using TensorFlow Lite.",
    outcome: "The detector achieved a mean average precision of 0.991 at an overlap threshold of 0.50. During live trials it sometimes labelled objects of a similar shape and colour as fresh eggs. I presented this project at ICGAB 2025 and received the Third Best Presenter award.",
    stats: [["0.944","Precision"],["1.000","Recall"],["0.991","mAP50"]],
    caption: "Overall detection metrics from Table 1 of our report. The live trial exposed errors beyond this evaluation set.",
    reflection: "Augmenting one picture in several ways still leaves the same objects in the background. The circled mistake on the phone made a stronger case for collecting new scenes than the scores alone could.",
    next: "I would collect images of similar objects and scenes without eggs, then reserve a separate location and lighting setup for testing.",
    sources: [
      ["Assyura, K. A. H., Rifany, M. K., Nandi, S. A., et al. (2025). Detecting rotten eggs with YOLOv12 and an Android smartphone camera. University of Brawijaya, BE1 team report in Indonesian, Table 1 and Figures 6–8."]
    ],
    related: "tomatoes"
  },

  {
    id: "bogor",
    category: "Internships",
    title: "Assessing land for agriculture",
    date: "August–December 2021",
    context: "GIS analyst intern · SEAMEO BIOTROP, Bogor, Indonesia",
    cover: "ridges.webp",
    alt: "Illustration of forested ridges at sunrise",
    tags: ["Terrain analysis","GIS","Landsat 8"],
    summary: "I combined satellite imagery and terrain information to examine how land cover and topography affect agricultural suitability.",
    method: "At the GIS and Remote Sensing Laboratory, I used Sentinel-2A for spectral indices, Pléiades for fine-scale mapping and Landsat 8 to study change over time. I combined these layers with terrain information derived from elevation data.",
    outcome: "Comparing terrain with land cover helped me distinguish what was growing on a site from the physical constraints on its use.",
    reflection: "A fine boundary on one image can be much more precise than the terrain information behind it. I learned to ask which layer sets the useful scale for a planning decision.",
    next: "I would compare the mapped boundaries with field observations and flag locations where the data sources disagree.",
    sources: [
      ["Setiyaki Aruma Nandi (2021). GIS and Remote Sensing Laboratory internship, SEAMEO Regional Centre for Tropical Biology. Personal project summary."]
    ],
    related: "indramayu"
  }
];
