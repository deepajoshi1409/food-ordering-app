const resList ={
    "statusCode": 0,
    "data": {
        "statusMessage": "done successfully",
        "pageOffset": {
            "nextOffset": "CI5kEOskKIDgktva5ImHYjDDDjgE",
            "widgetOffset": {
                "restaurantCountWidget": "",
                "collectionV5RestaurantListWidget_SimRestoRelevance_food": "8",
                "inlineFacetFilter": "",
                "collectionV5MastheadWidget": ""
            }
        },
        "cards": [
            {
                "card": {
                    "card": {
                        "@type": "type.googleapis.com/swiggy.gandalf.widgets.v2.CollectionMasthead",
                        "collectionId": "83634",
                        "title": "South Indian",
                        "description": "Explore hot & spicy dishes that are a specialty of South India.",
                        "imageId": "COLLECTIONS/IMAGES/MERCH/2024/8/20/a2d9550b-f4cf-4dbc-87ec-42c82405964a_South Indian (2).png",
                        "aspectRatio": "3.44",
                        "cta": {
                            "link": "swiggy://collectionV2?collection_id=83634&tags=layout_CCS_SouthIndian,south%20indian,layout_SouthIndian,ads_pc_south_indian",
                            "type": "collectionv2"
                        },
                        "type": "COLLECTION_MASTHEAD_TYPE_IMAGE_WITH_TEXT",
                        "count": "149 restaurants"
                    }
                }
            },
            {
                "card": {
                    "card": {
                        "@type": "type.googleapis.com/swiggy.gandalf.widgets.v2.InlineViewFilterSortWidget",
                        "sortConfigs": [
                            {
                                "key": "relevance",
                                "title": "Relevance (Default)",
                                "selected": true,
                                "defaultSelection": true
                            },
                            {
                                "key": "deliveryTimeAsc",
                                "title": "Delivery Time"
                            },
                            {
                                "key": "modelBasedRatingDesc",
                                "title": "Rating"
                            },
                            {
                                "key": "costForTwoAsc",
                                "title": "Cost: Low to High"
                            },
                            {
                                "key": "costForTwoDesc",
                                "title": "Cost: High to Low"
                            }
                        ],
                        "restaurantCount": 149,
                        "facetList": [
                            {
                                "label": "Veg/Non-Veg",
                                "id": "isVeg",
                                "selection": "SELECT_TYPE_MULTISELECT",
                                "facetInfo": [
                                    {
                                        "label": "Non Veg",
                                        "id": "isVegfacetquery0",
                                        "analytics": {},
                                        "openFilter": true
                                    },
                                    {
                                        "label": "Pure Veg",
                                        "id": "isVegfacetquery1",
                                        "analytics": {},
                                        "openFilter": true
                                    }
                                ],
                                "viewType": "VIEW_TYPE_HALF_CARD",
                                "subLabel": "Filterby",
                                "openFilter": true
                            },
                            {
                                "label": "Ratings",
                                "id": "rating",
                                "selection": "SELECT_TYPE_MULTISELECT",
                                "facetInfo": [
                                    {
                                        "label": "Ratings",
                                        "id": "ratingfacetquery0",
                                        "analytics": {},
                                        "openFilter": true
                                    },
                                    {
                                        "label": "Ratings 4.0+",
                                        "id": "ratingfacetquery1",
                                        "analytics": {},
                                        "openFilter": true
                                    },
                                    {
                                        "label": "Ratings 4.5+",
                                        "id": "ratingfacetquery2",
                                        "analytics": {},
                                        "openFilter": true
                                    }
                                ],
                                "viewType": "VIEW_TYPE_HALF_CARD",
                                "subLabel": "Filterby",
                                "openFilter": true
                            },
                            {
                                "label": "Delivery Time",
                                "id": "deliveryTime",
                                "selection": "SELECT_TYPE_MULTISELECT",
                                "facetInfo": [
                                    {
                                        "label": "Less than 30 mins",
                                        "id": "deliveryTimefacetquery0",
                                        "analytics": {},
                                        "openFilter": true
                                    },
                                    {
                                        "label": "Less than 45 mins",
                                        "id": "deliveryTimefacetquery1",
                                        "analytics": {},
                                        "openFilter": true
                                    }
                                ],
                                "viewType": "VIEW_TYPE_HALF_CARD",
                                "subLabel": "Filterby",
                                "openFilter": true
                            },
                            {
                                "label": "Cost For Two",
                                "id": "costForTwo",
                                "selection": "SELECT_TYPE_MULTISELECT",
                                "facetInfo": [
                                    {
                                        "label": "Less than Rs. 300",
                                        "id": "costForTwofacetquery0",
                                        "analytics": {},
                                        "openFilter": true
                                    },
                                    {
                                        "label": "Rs.300 - Rs.600",
                                        "id": "costForTwofacetquery1",
                                        "analytics": {},
                                        "openFilter": true
                                    },
                                    {
                                        "label": "Greater than Rs. 600",
                                        "id": "costForTwofacetquery2",
                                        "analytics": {},
                                        "openFilter": true
                                    }
                                ],
                                "viewType": "VIEW_TYPE_HALF_CARD",
                                "subLabel": "Filterby",
                                "openFilter": true
                            }
                        ],
                        "widgetId": "inlineFacetFilter"
                    }
                }
            },
            {
                "card": {
                    "card": {
                        "@type": "type.googleapis.com/swiggy.gandalf.widgets.v2.GridWidget",
                        "layout": {
                            "rows": 1,
                            "widgetPadding": {
                                "left": 16,
                                "right": 16
                            },
                            "widgetTheme": {
                                "defaultMode": {
                                    "backgroundColour": "#FFFFFF",
                                    "theme": "THEME_TYPE_LIGHT"
                                },
                                "darkMode": {
                                    "backgroundColour": "#1B3028",
                                    "theme": "THEME_TYPE_DARK"
                                }
                            }
                        },
                        "id": "restaurantCountWidget",
                        "gridElements": {
                            "infoWithStyle": {
                                "@type": "type.googleapis.com/swiggy.gandalf.widgets.v2.TextBoxV2",
                                "text": "149 Restaurants to explore",
                                "headerStyling": {
                                    "textSize": 15,
                                    "textColor": "text_color_highest_emphasis",
                                    "textFontName": "FONT_NAME_HEADER_H5",
                                    "maxLines": 1
                                }
                            }
                        }
                    }
                }
            },
            {
                "card": {
                    "card": {
                        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
                        "info": {
                            "id": "583",
                            "name": "Hotel Empire",
                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/7/27/19685b5d-77b6-40c8-9ca7-6b56fcd21edd_583.JPG",
                            "locality": "Jayanagar",
                            "areaName": "Jayanagar",
                            "costForTwo": "₹450 for two",
                            "cuisines": [
                                "Kebabs",
                                "Biryani"
                            ],
                            "avgRating": 4.5,
                            "parentId": "475",
                            "avgRatingString": "4.5",
                            "totalRatingsString": "73K+",
                            "promoted": true,
                            "adTrackingId": "cid=32573952~p=4~adgrpid=32573952#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=583~plpr=COLLECTION~eid=1e195bca-0512-4d96-8ae1-2cbe2621274d~srvts=1756834857012~collid=83634",
                            "sla": {
                                "deliveryTime": 37,
                                "lastMileTravel": 5.5,
                                "serviceability": "SERVICEABLE",
                                "slaString": "35-40 mins",
                                "lastMileTravelString": "5.5 km",
                                "iconType": "ICON_TYPE_EMPTY"
                            },
                            "availability": {
                                "nextCloseTime": "2025-09-03 02:45:00",
                                "opened": true
                            },
                            "badges": {},
                            "isOpen": true,
                            "type": "F",
                            "badgesV2": {
                                "entityBadges": {
                                    "textExtendedBadges": {},
                                    "textBased": {},
                                    "imageBased": {}
                                }
                            },
                            "aggregatedDiscountInfoV3": {
                                "header": "ITEMS",
                                "subHeader": "AT ₹149",
                                "logoCtx": {
                                    "text": "BENEFITS"
                                }
                            },
                            "orderabilityCommunication": {
                                "title": {},
                                "subTitle": {},
                                "message": {},
                                "customIcon": {},
                                "commsStyling": {}
                            },
                            "differentiatedUi": {
                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                "differentiatedUiMediaDetails": {
                                    "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                                    "lottie": {},
                                    "video": {}
                                }
                            },
                            "reviewsSummary": {},
                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                            "restaurantOfferPresentationInfo": {},
                            "externalRatings": {
                                "aggregatedRating": {
                                    "rating": "4.2",
                                    "ratingCount": "37K+"
                                },
                                "source": "GOOGLE",
                                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                            },
                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                            "campaignId": "32573952"
                        },
                        "analytics": {},
                        "cta": {
                            "link": "swiggy://menu?restaurant_id=583&source=collection&query=South%20Indian",
                            "text": "RESTAURANT_MENU",
                            "type": "DEEPLINK"
                        },
                        "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
                    },
                    "relevance": {
                        "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
                        "sectionId": "MENU_RETURN_FOOD"
                    }
                }
            },
            {
                "card": {
                    "card": {
                        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
                        "info": {
                            "id": "3241",
                            "name": "Meghana Foods",
                            "cloudinaryImageId": "e0vvulfbahjxjz6k4uwi",
                            "locality": "Residency Road",
                            "areaName": "Residency Road",
                            "costForTwo": "₹500 for two",
                            "cuisines": [
                                "Biryani",
                                "Andhra",
                                "South Indian",
                                "Chinese",
                                "Seafood"
                            ],
                            "avgRating": 4.7,
                            "parentId": "635",
                            "avgRatingString": "4.7",
                            "totalRatingsString": "87K+",
                            "sla": {
                                "deliveryTime": 30,
                                "lastMileTravel": 2.9,
                                "serviceability": "SERVICEABLE",
                                "slaString": "25-30 mins",
                                "lastMileTravelString": "2.9 km",
                                "iconType": "ICON_TYPE_EMPTY"
                            },
                            "availability": {
                                "nextCloseTime": "2025-09-02 23:59:00",
                                "opened": true
                            },
                            "badges": {
                                "imageBadges": [
                                    {
                                        "imageId": "Rxawards/_CATEGORY-Biryani.png",
                                        "description": "Delivery!"
                                    }
                                ]
                            },
                            "isOpen": true,
                            "aggregatedDiscountInfoV2": {},
                            "type": "F",
                            "badgesV2": {
                                "entityBadges": {
                                    "imageBased": {
                                        "badgeObject": [
                                            {
                                                "attributes": {
                                                    "description": "Delivery!",
                                                    "imageId": "Rxawards/_CATEGORY-Biryani.png"
                                                }
                                            }
                                        ]
                                    },
                                    "textExtendedBadges": {},
                                    "textBased": {}
                                }
                            },
                            "orderabilityCommunication": {
                                "title": {},
                                "subTitle": {},
                                "message": {},
                                "customIcon": {},
                                "commsStyling": {}
                            },
                            "differentiatedUi": {
                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                "differentiatedUiMediaDetails": {
                                    "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                                    "lottie": {},
                                    "video": {}
                                }
                            },
                            "reviewsSummary": {},
                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                            "restaurantOfferPresentationInfo": {},
                            "externalRatings": {
                                "aggregatedRating": {
                                    "rating": "4.3",
                                    "ratingCount": "21K+"
                                },
                                "source": "GOOGLE",
                                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                            },
                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                        },
                        "analytics": {},
                        "cta": {
                            "link": "swiggy://menu?restaurant_id=3241&source=collection&query=South%20Indian",
                            "text": "RESTAURANT_MENU",
                            "type": "DEEPLINK"
                        },
                        "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
                    },
                    "relevance": {
                        "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
                        "sectionId": "MENU_RETURN_FOOD"
                    }
                }
            },
            {
                "card": {
                    "card": {
                        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
                        "info": {
                            "id": "92384",
                            "name": "Ambur Star Briyani Since 1890",
                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/6/12/0c8c4776-ec27-4afb-bf41-113a08c0cd59_92384.jpg",
                            "locality": "Indiranagar",
                            "areaName": "Indiranagar",
                            "costForTwo": "₹600 for two",
                            "cuisines": [
                                "Biryani",
                                "Chettinad",
                                "Andhra",
                                "Beverages",
                                "Seafood"
                            ],
                            "avgRating": 4.5,
                            "parentId": "21400",
                            "avgRatingString": "4.5",
                            "totalRatingsString": "24K+",
                            "promoted": true,
                            "adTrackingId": "cid=32574349~p=6~adgrpid=32574349#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=92384~plpr=COLLECTION~eid=5e5c651d-5fc8-4eb3-8e68-740fdd7ea273~srvts=1756834857012~collid=83634",
                            "sla": {
                                "deliveryTime": 41,
                                "lastMileTravel": 7,
                                "serviceability": "SERVICEABLE",
                                "slaString": "40-45 mins",
                                "lastMileTravelString": "7.0 km",
                                "iconType": "ICON_TYPE_EMPTY"
                            },
                            "availability": {
                                "nextCloseTime": "2025-09-03 00:00:00",
                                "opened": true
                            },
                            "badges": {
                                "textExtendedBadges": [
                                    {
                                        "iconId": "guiltfree/GF_Logo_android_3x",
                                        "shortDescription": "options available",
                                        "fontColor": "#7E808C"
                                    }
                                ]
                            },
                            "isOpen": true,
                            "type": "F",
                            "badgesV2": {
                                "entityBadges": {
                                    "textBased": {},
                                    "imageBased": {},
                                    "textExtendedBadges": {
                                        "badgeObject": [
                                            {
                                                "attributes": {
                                                    "description": "",
                                                    "shortDescription": "options available",
                                                    "fontColor": "#7E808C",
                                                    "iconId": "guiltfree/GF_Logo_android_3x"
                                                }
                                            }
                                        ]
                                    }
                                }
                            },
                            "aggregatedDiscountInfoV3": {
                                "header": "ITEMS",
                                "subHeader": "AT ₹39",
                                "logoCtx": {
                                    "text": "BENEFITS"
                                }
                            },
                            "orderabilityCommunication": {
                                "title": {},
                                "subTitle": {},
                                "message": {},
                                "customIcon": {},
                                "commsStyling": {}
                            },
                            "differentiatedUi": {
                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                "differentiatedUiMediaDetails": {
                                    "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                                    "lottie": {},
                                    "video": {}
                                }
                            },
                            "reviewsSummary": {},
                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                            "restaurantOfferPresentationInfo": {},
                            "externalRatings": {
                                "aggregatedRating": {
                                    "rating": "3.8",
                                    "ratingCount": "1.9K+"
                                },
                                "source": "GOOGLE",
                                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                            },
                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                            "campaignId": "32574349"
                        },
                        "analytics": {},
                        "cta": {
                            "link": "swiggy://menu?restaurant_id=92384&source=collection&query=South%20Indian",
                            "text": "RESTAURANT_MENU",
                            "type": "DEEPLINK"
                        },
                        "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
                    },
                    "relevance": {
                        "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
                        "sectionId": "MENU_RETURN_FOOD"
                    }
                }
            },
            {
                "card": {
                    "card": {
                        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
                        "info": {
                            "id": "451468",
                            "name": "Kentacky Chicken Corner",
                            "cloudinaryImageId": "tltk4uz2na8q44tinrnf",
                            "locality": "Richmond Town",
                            "areaName": "Richmond Road",
                            "costForTwo": "₹400 for two",
                            "cuisines": [
                                "North Indian",
                                "Andhra",
                                "Seafood",
                                "Indian"
                            ],
                            "avgRating": 4.4,
                            "parentId": "271532",
                            "avgRatingString": "4.4",
                            "totalRatingsString": "719",
                            "sla": {
                                "deliveryTime": 24,
                                "lastMileTravel": 1.8,
                                "serviceability": "SERVICEABLE",
                                "slaString": "20-25 mins",
                                "lastMileTravelString": "1.8 km",
                                "iconType": "ICON_TYPE_EMPTY"
                            },
                            "availability": {
                                "nextCloseTime": "2025-09-02 23:45:00",
                                "opened": true
                            },
                            "badges": {},
                            "isOpen": true,
                            "aggregatedDiscountInfoV2": {},
                            "type": "F",
                            "badgesV2": {
                                "entityBadges": {
                                    "textBased": {},
                                    "imageBased": {},
                                    "textExtendedBadges": {}
                                }
                            },
                            "orderabilityCommunication": {
                                "title": {},
                                "subTitle": {},
                                "message": {},
                                "customIcon": {},
                                "commsStyling": {}
                            },
                            "differentiatedUi": {
                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                "differentiatedUiMediaDetails": {
                                    "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                                    "lottie": {},
                                    "video": {}
                                }
                            },
                            "reviewsSummary": {},
                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                            "restaurantOfferPresentationInfo": {},
                            "externalRatings": {
                                "aggregatedRating": {
                                    "rating": "3.9",
                                    "ratingCount": "466"
                                },
                                "source": "GOOGLE",
                                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                            },
                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                        },
                        "analytics": {},
                        "cta": {
                            "link": "swiggy://menu?restaurant_id=451468&source=collection&query=South%20Indian",
                            "text": "RESTAURANT_MENU",
                            "type": "DEEPLINK"
                        },
                        "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
                    },
                    "relevance": {
                        "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
                        "sectionId": "MENU_RETURN_FOOD"
                    }
                }
            },
            {
                "card": {
                    "card": {
                        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
                        "info": {
                            "id": "1061541",
                            "name": "KOMBOZZ by Thalappakatti",
                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/3/18/3661f40f-6e5c-4b6c-9055-c67614f152d7_1061541.jpg",
                            "locality": "Bangalore�",
                            "areaName": "M G ROAD, Bangalore?",
                            "costForTwo": "₹450 for two",
                            "cuisines": [
                                "Chinese",
                                "Biryani",
                                "Desserts",
                                "South Indian",
                                "Beverages",
                                "North Indian"
                            ],
                            "avgRating": 4.3,
                            "parentId": "616357",
                            "avgRatingString": "4.3",
                            "totalRatingsString": "112",
                            "promoted": true,
                            "adTrackingId": "cid=32548244~p=11~adgrpid=32548244#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=1061541~plpr=COLLECTION~eid=65f16559-bf74-4a55-9a51-90057e9d7f28~srvts=1756834857013~collid=83634",
                            "sla": {
                                "deliveryTime": 34,
                                "lastMileTravel": 3,
                                "serviceability": "SERVICEABLE",
                                "slaString": "30-35 mins",
                                "lastMileTravelString": "3.0 km",
                                "iconType": "ICON_TYPE_EMPTY"
                            },
                            "availability": {
                                "nextCloseTime": "2025-09-03 00:00:00",
                                "opened": true
                            },
                            "badges": {},
                            "isOpen": true,
                            "type": "F",
                            "badgesV2": {
                                "entityBadges": {
                                    "textBased": {},
                                    "imageBased": {},
                                    "textExtendedBadges": {}
                                }
                            },
                            "aggregatedDiscountInfoV3": {
                                "header": "ITEMS",
                                "subHeader": "AT ₹89",
                                "logoCtx": {
                                    "text": "BENEFITS"
                                }
                            },
                            "orderabilityCommunication": {
                                "title": {},
                                "subTitle": {},
                                "message": {},
                                "customIcon": {},
                                "commsStyling": {}
                            },
                            "differentiatedUi": {
                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                "differentiatedUiMediaDetails": {
                                    "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                                    "lottie": {},
                                    "video": {}
                                }
                            },
                            "reviewsSummary": {},
                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                            "isNewlyOnboarded": true,
                            "restaurantOfferPresentationInfo": {},
                            "externalRatings": {
                                "aggregatedRating": {
                                    "rating": "--"
                                }
                            },
                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                            "campaignId": "32548244"
                        },
                        "analytics": {},
                        "cta": {
                            "link": "swiggy://menu?restaurant_id=1061541&source=collection&query=South%20Indian",
                            "text": "RESTAURANT_MENU",
                            "type": "DEEPLINK"
                        },
                        "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
                    },
                    "relevance": {
                        "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
                        "sectionId": "MENU_RETURN_FOOD"
                    }
                }
            },
            {
                "card": {
                    "card": {
                        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
                        "info": {
                            "id": "52336",
                            "name": "Hotel Ocea",
                            "cloudinaryImageId": "ov2nfsw817tchfs7qcey",
                            "locality": "Markham Road",
                            "areaName": "Central Bangalore",
                            "costForTwo": "₹300 for two",
                            "cuisines": [
                                "North Indian",
                                "Arabian",
                                "Seafood",
                                "Biryani",
                                "Chinese",
                                "Kebabs",
                                "Coastal"
                            ],
                            "avgRating": 4.5,
                            "parentId": "100843",
                            "avgRatingString": "4.5",
                            "totalRatingsString": "2.6K+",
                            "sla": {
                                "deliveryTime": 32,
                                "lastMileTravel": 2.8,
                                "serviceability": "SERVICEABLE",
                                "slaString": "30-35 mins",
                                "lastMileTravelString": "2.8 km",
                                "iconType": "ICON_TYPE_EMPTY"
                            },
                            "availability": {
                                "nextCloseTime": "2025-09-02 23:59:00",
                                "opened": true
                            },
                            "badges": {},
                            "isOpen": true,
                            "type": "F",
                            "badgesV2": {
                                "entityBadges": {
                                    "textBased": {},
                                    "imageBased": {},
                                    "textExtendedBadges": {}
                                }
                            },
                            "aggregatedDiscountInfoV3": {
                                "header": "₹200 OFF",
                                "subHeader": "ABOVE ₹799",
                                "discountTag": "FLAT DEAL",
                                "logoCtx": {
                                    "text": "BENEFITS"
                                }
                            },
                            "orderabilityCommunication": {
                                "title": {},
                                "subTitle": {},
                                "message": {},
                                "customIcon": {},
                                "commsStyling": {}
                            },
                            "differentiatedUi": {
                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                "differentiatedUiMediaDetails": {
                                    "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                                    "lottie": {},
                                    "video": {}
                                }
                            },
                            "reviewsSummary": {},
                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                            "restaurantOfferPresentationInfo": {},
                            "externalRatings": {
                                "aggregatedRating": {
                                    "rating": "--"
                                }
                            },
                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                        },
                        "analytics": {},
                        "cta": {
                            "link": "swiggy://menu?restaurant_id=52336&source=collection&query=South%20Indian",
                            "text": "RESTAURANT_MENU",
                            "type": "DEEPLINK"
                        },
                        "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
                    },
                    "relevance": {
                        "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
                        "sectionId": "MENU_RETURN_FOOD"
                    }
                }
            },
            {
                "card": {
                    "card": {
                        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
                        "info": {
                            "id": "737438",
                            "name": "Haldiram's Restaurant",
                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/7/9/dc16b650-8757-4b3c-8fe5-9a9a0a836593_737438.jpg",
                            "locality": "Basaveshwara Nagar",
                            "areaName": "Basaveshwara Nagar",
                            "costForTwo": "₹400 for two",
                            "cuisines": [
                                "North Indian",
                                "Chaat",
                                "Chinese",
                                "South Indian",
                                "Fast Food",
                                "Snacks",
                                "sandwich",
                                "Burger",
                                "pizza",
                                "Pasta"
                            ],
                            "avgRating": 4.2,
                            "veg": true,
                            "parentId": "351771",
                            "avgRatingString": "4.2",
                            "totalRatingsString": "1.8K+",
                            "promoted": true,
                            "adTrackingId": "cid=32575560~p=12~adgrpid=32575560#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=737438~plpr=COLLECTION~eid=b6a209f3-a219-4d33-a8c8-bd5ad07c642e~srvts=1756834857013~collid=83634",
                            "sla": {
                                "deliveryTime": 44,
                                "lastMileTravel": 7.8,
                                "serviceability": "SERVICEABLE",
                                "slaString": "40-45 mins",
                                "lastMileTravelString": "7.8 km",
                                "iconType": "ICON_TYPE_EMPTY"
                            },
                            "availability": {
                                "nextCloseTime": "2025-09-03 02:00:00",
                                "opened": true
                            },
                            "badges": {
                                "imageBadges": [
                                    {
                                        "imageId": "v1690360529/Ratnesh_Badges/Only_on_swiggy_badge_4x.png",
                                        "description": "OnlyOnSwiggy"
                                    },
                                    {
                                        "imageId": "v1695133679/badges/Pure_Veg111.png",
                                        "description": "pureveg"
                                    }
                                ]
                            },
                            "isOpen": true,
                            "type": "F",
                            "badgesV2": {
                                "entityBadges": {
                                    "textBased": {},
                                    "imageBased": {
                                        "badgeObject": [
                                            {
                                                "attributes": {
                                                    "imageId": "v1690360529/Ratnesh_Badges/Only_on_swiggy_badge_4x.png",
                                                    "description": "OnlyOnSwiggy"
                                                }
                                            },
                                            {
                                                "attributes": {
                                                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                                                    "description": "pureveg"
                                                }
                                            }
                                        ]
                                    },
                                    "textExtendedBadges": {}
                                }
                            },
                            "aggregatedDiscountInfoV3": {
                                "header": "₹125 OFF",
                                "subHeader": "ABOVE ₹349",
                                "discountTag": "FLAT DEAL",
                                "logoCtx": {
                                    "text": "BENEFITS"
                                }
                            },
                            "orderabilityCommunication": {
                                "title": {},
                                "subTitle": {},
                                "message": {},
                                "customIcon": {},
                                "commsStyling": {}
                            },
                            "differentiatedUi": {
                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                "differentiatedUiMediaDetails": {
                                    "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                                    "lottie": {},
                                    "video": {}
                                }
                            },
                            "reviewsSummary": {},
                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                            "restaurantOfferPresentationInfo": {},
                            "externalRatings": {
                                "aggregatedRating": {
                                    "rating": "4.0",
                                    "ratingCount": "842"
                                },
                                "source": "GOOGLE",
                                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                            },
                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                            "campaignId": "32575560"
                        },
                        "analytics": {},
                        "cta": {
                            "link": "swiggy://menu?restaurant_id=737438&source=collection&query=South%20Indian",
                            "text": "RESTAURANT_MENU",
                            "type": "DEEPLINK"
                        },
                        "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
                    },
                    "relevance": {
                        "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
                        "sectionId": "MENU_RETURN_FOOD"
                    }
                }
            }
        ],
        "firstOffsetRequest": true,
        "nextFetch": 3
    },
    "tid": "7e5f082a-3cfa-4a34-9e8f-eb4475064765",
    "sid": "mna06612-4c80-433f-af1b-61b8f2078aaf",
    "deviceId": "822b16a2-193e-5ca4-873b-68b5209cfc7f",
    "csrfToken": "Vua9TqCWmkAq-byOR2fgl4d2DjBz08ZGqNcdTLr8"
}
export default resList;