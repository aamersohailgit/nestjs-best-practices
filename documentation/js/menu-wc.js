'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">nestjs-basics documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AppModule-28ea9bd28e506f04f0a7f729d565a8f3730fb41548a2d1406c892dc38d367bfc48d91965ce889e6515c9a90aad4850952b73161e41914eaf44d030c13aea229a"' : 'data-bs-target="#xs-controllers-links-module-AppModule-28ea9bd28e506f04f0a7f729d565a8f3730fb41548a2d1406c892dc38d367bfc48d91965ce889e6515c9a90aad4850952b73161e41914eaf44d030c13aea229a"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-28ea9bd28e506f04f0a7f729d565a8f3730fb41548a2d1406c892dc38d367bfc48d91965ce889e6515c9a90aad4850952b73161e41914eaf44d030c13aea229a"' :
                                            'id="xs-controllers-links-module-AppModule-28ea9bd28e506f04f0a7f729d565a8f3730fb41548a2d1406c892dc38d367bfc48d91965ce889e6515c9a90aad4850952b73161e41914eaf44d030c13aea229a"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-28ea9bd28e506f04f0a7f729d565a8f3730fb41548a2d1406c892dc38d367bfc48d91965ce889e6515c9a90aad4850952b73161e41914eaf44d030c13aea229a"' : 'data-bs-target="#xs-injectables-links-module-AppModule-28ea9bd28e506f04f0a7f729d565a8f3730fb41548a2d1406c892dc38d367bfc48d91965ce889e6515c9a90aad4850952b73161e41914eaf44d030c13aea229a"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-28ea9bd28e506f04f0a7f729d565a8f3730fb41548a2d1406c892dc38d367bfc48d91965ce889e6515c9a90aad4850952b73161e41914eaf44d030c13aea229a"' :
                                        'id="xs-injectables-links-module-AppModule-28ea9bd28e506f04f0a7f729d565a8f3730fb41548a2d1406c892dc38d367bfc48d91965ce889e6515c9a90aad4850952b73161e41914eaf44d030c13aea229a"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-d07c40a96da924939f87555c85c9994fa774005ec57e04f5703f25d6596930486e896d27a5346a8be218ecd009ab684f0020b6f97aadbb6d6615aec1d762fc16"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-d07c40a96da924939f87555c85c9994fa774005ec57e04f5703f25d6596930486e896d27a5346a8be218ecd009ab684f0020b6f97aadbb6d6615aec1d762fc16"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-d07c40a96da924939f87555c85c9994fa774005ec57e04f5703f25d6596930486e896d27a5346a8be218ecd009ab684f0020b6f97aadbb6d6615aec1d762fc16"' :
                                            'id="xs-controllers-links-module-AuthModule-d07c40a96da924939f87555c85c9994fa774005ec57e04f5703f25d6596930486e896d27a5346a8be218ecd009ab684f0020b6f97aadbb6d6615aec1d762fc16"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-d07c40a96da924939f87555c85c9994fa774005ec57e04f5703f25d6596930486e896d27a5346a8be218ecd009ab684f0020b6f97aadbb6d6615aec1d762fc16"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-d07c40a96da924939f87555c85c9994fa774005ec57e04f5703f25d6596930486e896d27a5346a8be218ecd009ab684f0020b6f97aadbb6d6615aec1d762fc16"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-d07c40a96da924939f87555c85c9994fa774005ec57e04f5703f25d6596930486e896d27a5346a8be218ecd009ab684f0020b6f97aadbb6d6615aec1d762fc16"' :
                                        'id="xs-injectables-links-module-AuthModule-d07c40a96da924939f87555c85c9994fa774005ec57e04f5703f25d6596930486e896d27a5346a8be218ecd009ab684f0020b6f97aadbb6d6615aec1d762fc16"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/CommonModule.html" data-type="entity-link" >CommonModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/PostsModule.html" data-type="entity-link" >PostsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-PostsModule-040eab0b12cf1e2727150b655c448eaa55e95aef7584da6ed53105a74c879001ea0d32a17d81931a27e658560a30ca43e626ea7f6df8fddee789f59bcf9c08e9"' : 'data-bs-target="#xs-controllers-links-module-PostsModule-040eab0b12cf1e2727150b655c448eaa55e95aef7584da6ed53105a74c879001ea0d32a17d81931a27e658560a30ca43e626ea7f6df8fddee789f59bcf9c08e9"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-PostsModule-040eab0b12cf1e2727150b655c448eaa55e95aef7584da6ed53105a74c879001ea0d32a17d81931a27e658560a30ca43e626ea7f6df8fddee789f59bcf9c08e9"' :
                                            'id="xs-controllers-links-module-PostsModule-040eab0b12cf1e2727150b655c448eaa55e95aef7584da6ed53105a74c879001ea0d32a17d81931a27e658560a30ca43e626ea7f6df8fddee789f59bcf9c08e9"' }>
                                            <li class="link">
                                                <a href="controllers/PostsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PostsModule-040eab0b12cf1e2727150b655c448eaa55e95aef7584da6ed53105a74c879001ea0d32a17d81931a27e658560a30ca43e626ea7f6df8fddee789f59bcf9c08e9"' : 'data-bs-target="#xs-injectables-links-module-PostsModule-040eab0b12cf1e2727150b655c448eaa55e95aef7584da6ed53105a74c879001ea0d32a17d81931a27e658560a30ca43e626ea7f6df8fddee789f59bcf9c08e9"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PostsModule-040eab0b12cf1e2727150b655c448eaa55e95aef7584da6ed53105a74c879001ea0d32a17d81931a27e658560a30ca43e626ea7f6df8fddee789f59bcf9c08e9"' :
                                        'id="xs-injectables-links-module-PostsModule-040eab0b12cf1e2727150b655c448eaa55e95aef7584da6ed53105a74c879001ea0d32a17d81931a27e658560a30ca43e626ea7f6df8fddee789f59bcf9c08e9"' }>
                                        <li class="link">
                                            <a href="injectables/PostsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-05b08e99781fc43abcebdd904794267d16260a6fdb1cb25a44d45073ca1a8b397e34f77d129a6519971bded10802c22fda17697e956c9617eac53225ebbb37be"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-05b08e99781fc43abcebdd904794267d16260a6fdb1cb25a44d45073ca1a8b397e34f77d129a6519971bded10802c22fda17697e956c9617eac53225ebbb37be"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-05b08e99781fc43abcebdd904794267d16260a6fdb1cb25a44d45073ca1a8b397e34f77d129a6519971bded10802c22fda17697e956c9617eac53225ebbb37be"' :
                                            'id="xs-controllers-links-module-UsersModule-05b08e99781fc43abcebdd904794267d16260a6fdb1cb25a44d45073ca1a8b397e34f77d129a6519971bded10802c22fda17697e956c9617eac53225ebbb37be"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-05b08e99781fc43abcebdd904794267d16260a6fdb1cb25a44d45073ca1a8b397e34f77d129a6519971bded10802c22fda17697e956c9617eac53225ebbb37be"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-05b08e99781fc43abcebdd904794267d16260a6fdb1cb25a44d45073ca1a8b397e34f77d129a6519971bded10802c22fda17697e956c9617eac53225ebbb37be"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-05b08e99781fc43abcebdd904794267d16260a6fdb1cb25a44d45073ca1a8b397e34f77d129a6519971bded10802c22fda17697e956c9617eac53225ebbb37be"' :
                                        'id="xs-injectables-links-module-UsersModule-05b08e99781fc43abcebdd904794267d16260a6fdb1cb25a44d45073ca1a8b397e34f77d129a6519971bded10802c22fda17697e956c9617eac53225ebbb37be"' }>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/Auth.html" data-type="entity-link" >Auth</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateAuthDto.html" data-type="entity-link" >CreateAuthDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePostDto.html" data-type="entity-link" >CreatePostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePostMetaOptionDto.html" data-type="entity-link" >CreatePostMetaOptionDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/GetUsersDto.html" data-type="entity-link" >GetUsersDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PaginatedResponse.html" data-type="entity-link" >PaginatedResponse</a>
                            </li>
                            <li class="link">
                                <a href="classes/PaginationDto.html" data-type="entity-link" >PaginationDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/Post.html" data-type="entity-link" >Post</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateAuthDto.html" data-type="entity-link" >UpdateAuthDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdatePostDto.html" data-type="entity-link" >UpdatePostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateUserDto.html" data-type="entity-link" >UpdateUserDto</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UsersService.html" data-type="entity-link" >UsersService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});